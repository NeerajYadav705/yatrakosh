<?php
// app/Http/Controllers/Api/CustomerBookingController.php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Hotel;
use Illuminate\Support\Facades\Validator; 
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use PDF;

class CustomerBookingController extends Controller
{
    public function index(Request $request)
    {
        $bookings = Booking::with(['hotel'])
            ->where('customer_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $bookings
        ]);
    }

    public function show(Request $request, $id)
    {
        $booking = Booking::with(['hotel'])
            ->where('customer_id', $request->user()->id)
            ->where('id', $id)
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $booking
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'hotel_id' => 'required|exists:hotels,id',
            'check_in' => 'required|date|after_or_equal:today',
            'check_out' => 'required|date|after:check_in',
            'number_of_guests' => 'required|integer|min:1',
            'number_of_rooms' => 'required|integer|min:1',
            'special_requests' => 'nullable|string|max:500',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            DB::beginTransaction();

            $hotel = Hotel::findOrFail($request->hotel_id);
            $checkIn = \Carbon\Carbon::parse($request->check_in);
            $checkOut = \Carbon\Carbon::parse($request->check_out);
            $nights = $checkIn->diffInDays($checkOut);
            
            $totalAmount = $hotel->price * $request->number_of_rooms * $nights;

            $booking = Booking::create([
                'customer_id' => $request->user()->id,
                'hotel_id' => $request->hotel_id,
                'check_in' => $request->check_in,
                'check_out' => $request->check_out,
                'number_of_guests' => $request->number_of_guests,
                'number_of_rooms' => $request->number_of_rooms,
                'total_amount' => $totalAmount,
                'special_requests' => $request->special_requests,
                'status' => 'confirmed',
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'data' => $booking,
                'message' => 'Booking created successfully!'
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Error creating booking: ' . $e->getMessage()
            ], 500);
        }
    }

    public function cancel(Request $request, $id)
    {
        $booking = Booking::where('customer_id', $request->user()->id)
            ->where('id', $id)
            ->firstOrFail();

        if ($booking->status === 'cancelled') {
            return response()->json([
                'success' => false,
                'message' => 'Booking is already cancelled'
            ], 422);
        }

        $booking->update(['status' => 'cancelled']);

        return response()->json([
            'success' => true,
            'message' => 'Booking cancelled successfully'
        ]);
    }

    public function invoice($id)
    {
        $booking = Booking::with(['customer', 'hotel'])
            ->where('id', $id)
            ->firstOrFail();

        $pdf = PDF::loadView('pdf.invoice', compact('booking'));

        return $pdf->download('invoice-' . $booking->booking_reference . '.pdf');
    }
}