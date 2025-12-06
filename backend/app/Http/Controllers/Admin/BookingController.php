<?php
// app/Http/Controllers/Admin/BookingController.php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Customer;
use App\Models\Hotel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class BookingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $bookings = Booking::with(['customer', 'hotel'])
            ->latest()
            ->get();

        // FIX: Return the INDEX view, not the SHOW view
        return view('admin.bookings.index', compact('bookings'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $hotels = Hotel::where('status', 'active')->get();
        $customers = Customer::all();

        // Log if no customers exist
        if ($customers->isEmpty()) {
            \Log::info('No existing customers found in database');
        }

        return view('admin.bookings.create', compact('hotels', 'customers'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        \Log::info('Booking store method called', ['request_data' => $request->all()]);

        // Validate the request with conditional rules
        $validationRules = [
            'customer_type' => 'required|in:existing,new',
            'hotel_id' => 'required|exists:hotels,id',
            'check_in' => 'required|date|after_or_equal:today',
            'check_out' => 'required|date|after:check_in',
            'number_of_guests' => 'required|integer|min:1',
            'number_of_rooms' => 'required|integer|min:1',
            'special_requests' => 'nullable|string|max:500',
        ];

        // Conditionally add customer validation rules
        if ($request->customer_type === 'existing') {
            $validationRules['existing_customer_id'] = 'required|exists:customers,id';
        } else {
            $validationRules['name'] = 'required|string|max:255';
            $validationRules['email'] = 'required|email|unique:customers,email';
            $validationRules['phone'] = 'required|string|max:20';
            $validationRules['identity_type'] = 'required|string';
            $validationRules['identity_number'] = 'required|string';
            $validationRules['identity_proof'] = 'nullable|file|mimes:jpg,jpeg,png,pdf|max:2048';
        }

        $request->validate($validationRules);

        \Log::info('Validation passed');

        try {
            // Handle customer creation/selection
            if ($request->customer_type === 'new') {
                \Log::info('Creating new customer');

                // Check if email already exists (additional check)
                $existingCustomer = Customer::where('email', $request->email)->first();
                if ($existingCustomer) {
                    return redirect()->back()
                        ->with('error', 'Email already exists. Please use existing customer option.')
                        ->withInput();
                }

                // Generate random password
                $password = Str::random(8);

                $customerData = [
                    'name' => $request->name,
                    'email' => $request->email,
                    'phone' => $request->phone,
                    'password' => Hash::make($password),
                    'identity_type' => $request->identity_type,
                    'identity_number' => $request->identity_number,
                ];

                // Handle identity proof upload
                if ($request->hasFile('identity_proof')) {
                    \Log::info('Uploading identity proof');
                    $file = $request->file('identity_proof');
                    $fileName = time() . '_' . $file->getClientOriginalName();
                    $filePath = $file->storeAs('identity_proofs', $fileName, 'public');
                    $customerData['identity_proof'] = $filePath;
                }

                $customer = Customer::create($customerData);
                $customerId = $customer->id;

                // Store the plain password to show to admin
                $generatedPassword = $password;
            } else {
                \Log::info('Using existing customer', ['customer_id' => $request->existing_customer_id]);
                $customerId = $request->existing_customer_id;
                $customer = Customer::find($customerId);

                if (!$customer) {
                    return redirect()->back()
                        ->with('error', 'Selected customer not found.')
                        ->withInput();
                }

                $generatedPassword = null;
            }

            // Calculate total amount
            $hotel = Hotel::findOrFail($request->hotel_id);
            $checkIn = \Carbon\Carbon::parse($request->check_in);
            $checkOut = \Carbon\Carbon::parse($request->check_out);
            $nights = $checkIn->diffInDays($checkOut);

            $totalAmount = $hotel->price * $request->number_of_rooms * $nights;

            \Log::info('Creating booking', [
                'customer_id' => $customerId,
                'hotel_id' => $request->hotel_id,
                'total_amount' => $totalAmount
            ]);

            // Create booking - booking_reference will be auto-generated in model boot method
            $booking = Booking::create([
                'customer_id' => $customerId,
                'hotel_id' => $request->hotel_id,
                'check_in' => $request->check_in,
                'check_out' => $request->check_out,
                'number_of_guests' => $request->number_of_guests,
                'number_of_rooms' => $request->number_of_rooms,
                'total_amount' => $totalAmount,
                'special_requests' => $request->special_requests,
                'status' => 'confirmed',
            ]);

            \Log::info('Booking created successfully', [
                'booking_id' => $booking->id,
                'booking_reference' => $booking->booking_reference
            ]);

            // Prepare success message
            $successMessage = 'Booking created successfully! Booking Reference: ' . $booking->booking_reference;
            if ($generatedPassword) {
                $successMessage .= "<br>Customer login credentials - Email: {$request->email}, Password: {$generatedPassword}";
            }

            return redirect()->route('admin.bookings.index')
                ->with('success', $successMessage);

        } catch (\Exception $e) {
            \Log::error('Error creating booking: ' . $e->getMessage(), [
                'exception' => $e,
                'trace' => $e->getTraceAsString(),
                'request_data' => $request->all()
            ]);

            return redirect()->back()
                ->with('error', 'Error creating booking: ' . $e->getMessage())
                ->withInput();
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Booking $booking)
    {
        $booking->load(['customer', 'hotel']);
        // FIX: Return single booking to show view
        return view('admin.bookings.show', compact('booking'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Booking $booking)
    {
        $hotels = Hotel::where('status', 'active')->get();
        $customers = Customer::all();
        $booking->load(['customer', 'hotel']);

        return view('admin.bookings.edit', compact('booking', 'hotels', 'customers'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Booking $booking)
    {
        $request->validate([
            'hotel_id' => 'required|exists:hotels,id',
            'check_in' => 'required|date',
            'check_out' => 'required|date|after:check_in',
            'number_of_guests' => 'required|integer|min:1',
            'number_of_rooms' => 'required|integer|min:1',
            'status' => 'required|in:confirmed,cancelled,completed',
            'special_requests' => 'nullable|string|max:500',
        ]);

        try {
            // Calculate total amount
            $hotel = Hotel::findOrFail($request->hotel_id);
            $checkIn = \Carbon\Carbon::parse($request->check_in);
            $checkOut = \Carbon\Carbon::parse($request->check_out);
            $nights = $checkIn->diffInDays($checkOut);

            $totalAmount = $hotel->price * $request->number_of_rooms * $nights;

            $booking->update([
                'hotel_id' => $request->hotel_id,
                'check_in' => $request->check_in,
                'check_out' => $request->check_out,
                'number_of_guests' => $request->number_of_guests,
                'number_of_rooms' => $request->number_of_rooms,
                'total_amount' => $totalAmount,
                'status' => $request->status,
                'special_requests' => $request->special_requests,
            ]);

            return redirect()->route('admin.bookings.index')
                ->with('success', 'Booking updated successfully!');

        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Error updating booking: ' . $e->getMessage())
                ->withInput();
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Booking $booking)
    {
        try {
            $booking->delete();

            return redirect()->route('admin.bookings.index')
                ->with('success', 'Booking deleted successfully!');

        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Error deleting booking: ' . $e->getMessage());
        }
    }

    /**
     * Get customer details via AJAX
     */
    public function getCustomerDetails($id)
    {
        $customer = Customer::find($id);

        if (!$customer) {
            return response()->json([
                'success' => false,
                'message' => 'Customer not found'
            ]);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'name' => $customer->name,
                'email' => $customer->email,
                'phone' => $customer->phone,
                'identity_type' => $customer->identity_type,
                'identity_number' => $customer->identity_number,
            ]
        ]);
    }

    /**
     * Calculate booking amount
     */
    public function calculateAmount(Request $request)
    {
        $request->validate([
            'hotel_id' => 'required|exists:hotels,id',
            'check_in' => 'required|date',
            'check_out' => 'required|date|after:check_in',
            'number_of_rooms' => 'required|integer|min:1',
        ]);

        try {
            $hotel = Hotel::findOrFail($request->hotel_id);
            $checkIn = \Carbon\Carbon::parse($request->check_in);
            $checkOut = \Carbon\Carbon::parse($request->check_out);
            $nights = $checkIn->diffInDays($checkOut);

            $totalAmount = $hotel->price * $request->number_of_rooms * $nights;

            return response()->json([
                'success' => true,
                'data' => [
                    'total_amount' => $totalAmount,
                    'price_per_night' => $hotel->price,
                    'nights' => $nights,
                    'rooms' => $request->number_of_rooms,
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error calculating amount: ' . $e->getMessage()
            ]);
        }
    }
}