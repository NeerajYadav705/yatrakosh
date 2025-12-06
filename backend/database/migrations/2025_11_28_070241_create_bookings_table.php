<?php
// database/migrations/2024_01_01_create_bookings_table.php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateBookingsTable extends Migration
{
    public function up()
    {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('booking_reference')->unique();
            $table->foreignId('customer_id')->constrained()->onDelete('cascade');
            $table->foreignId('hotel_id')->constrained()->onDelete('cascade');
            $table->date('check_in');
            $table->date('check_out');
            $table->integer('number_of_guests');
            $table->integer('number_of_rooms');
            $table->decimal('total_amount', 10, 2);
            $table->string('status')->default('confirmed'); // confirmed, cancelled, completed
            $table->text('special_requests')->nullable();
            $table->json('guest_details')->nullable(); // JSON for multiple guests
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('bookings');
    }
}