<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('vehicles', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('brand');
            $table->string('model');
            $table->enum('vehicle_type', ['hatchback', 'sedan', 'suv', 'luxury', 'electric']);
            $table->enum('fuel_type', ['petrol', 'diesel', 'electric', 'cng', 'hybrid']);
            $table->integer('seating_capacity');
            $table->decimal('price_per_day', 10, 2);
            $table->decimal('price_per_hour', 8, 2)->nullable();
            $table->string('transmission');
            $table->integer('year');
            $table->string('color');
            $table->text('features')->nullable();
            $table->text('description');
            $table->string('image_url')->nullable();
            $table->json('gallery_images')->nullable();
            $table->enum('status', ['available', 'booked', 'maintenance'])->default('available');
            $table->string('location');
            $table->integer('mileage')->nullable();
            $table->boolean('ac')->default(true);
            $table->boolean('music_system')->default(true);
            $table->boolean('bluetooth')->default(false);
            $table->boolean('airbags')->default(false);
            $table->integer('bags_capacity')->default(2);
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('vehicles');
    }
};