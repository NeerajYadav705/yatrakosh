<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('packages', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('destination');
            $table->integer('duration_days');
            $table->integer('duration_nights');
            $table->decimal('price', 10, 2);
            $table->decimal('discount_price', 10, 2)->nullable();
            $table->enum('package_type', ['family', 'honeymoon', 'adventure', 'luxury', 'budget', 'group']);
            $table->text('description');
            $table->text('inclusions')->nullable(); // What's included
            $table->text('exclusions')->nullable(); // What's not included
            $table->text('itinerary')->nullable(); // JSON array of daily itinerary
            $table->string('image_url')->nullable();
            $table->json('gallery_images')->nullable();
            $table->string('pdf_url')->nullable(); // PDF brochure
            $table->enum('status', ['active', 'inactive'])->default('active');
            $table->integer('max_people')->default(2);
            $table->boolean('featured')->default(false);
            $table->boolean('hotel_included')->default(true);
            $table->boolean('meals_included')->default(true);
            $table->boolean('transport_included')->default(true);
            $table->boolean('guide_included')->default(false);
            $table->boolean('activities_included')->default(false);
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('packages');
    }
};