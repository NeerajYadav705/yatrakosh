<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Hotel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class HotelController extends Controller {
    public function index() {
        $hotels = Hotel::latest()->get();
        return view('admin.hotels.index', compact('hotels'));
    }

    public function create() {
        return view('admin.hotels.create');
    }

    public function store(Request $request) {
        $request->validate([
            'name' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'pdf' => 'nullable|mimes:pdf|max:2048',
        ]);

        $imageUrl = null;
        $pdfUrl = null;

        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('hotels/images', 'public');
            $imageUrl = Storage::url($imagePath);
        }

        if ($request->hasFile('pdf')) {
            $pdfPath = $request->file('pdf')->store('hotels/pdfs', 'public');
            $pdfUrl = Storage::url($pdfPath);
        }

        Hotel::create([
            'name' => $request->name,
            'location' => $request->location,
            'description' => $request->description,
            'price' => $request->price,
            'image_url' => $imageUrl,
            'pdf_url' => $pdfUrl,
            'status' => $request->status ?? 'active',
        ]);

        return redirect()->route('admin.hotels.index')->with('success', 'Hotel created successfully.');
    }

    public function edit(Hotel $hotel) {
        return view('admin.hotels.edit', compact('hotel'));
    }

    public function update(Request $request, Hotel $hotel) {
        $request->validate([
            'name' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'pdf' => 'nullable|mimes:pdf|max:2048',
        ]);

        $data = $request->only(['name', 'location', 'description', 'price', 'status']);

        if ($request->hasFile('image')) {
            if ($hotel->image_url) {
                $oldImagePath = str_replace('/storage/', '', $hotel->image_url);
                Storage::disk('public')->delete($oldImagePath);
            }
            $imagePath = $request->file('image')->store('hotels/images', 'public');
            $data['image_url'] = Storage::url($imagePath);
        }

        if ($request->hasFile('pdf')) {
            if ($hotel->pdf_url) {
                $oldPdfPath = str_replace('/storage/', '', $hotel->pdf_url);
                Storage::disk('public')->delete($oldPdfPath);
            }
            $pdfPath = $request->file('pdf')->store('hotels/pdfs', 'public');
            $data['pdf_url'] = Storage::url($pdfPath);
        }

        $hotel->update($data);
        return redirect()->route('admin.hotels.index')->with('success', 'Hotel updated successfully.');
    }

    public function destroy(Hotel $hotel) {
        if ($hotel->image_url) {
            $imagePath = str_replace('/storage/', '', $hotel->image_url);
            Storage::disk('public')->delete($imagePath);
        }
        if ($hotel->pdf_url) {
            $pdfPath = str_replace('/storage/', '', $hotel->pdf_url);
            Storage::disk('public')->delete($pdfPath);
        }
        $hotel->delete();
        return redirect()->route('admin.hotels.index')->with('success', 'Hotel deleted successfully.');
    }
}