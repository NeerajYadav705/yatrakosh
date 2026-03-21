{{-- database/migrations/xxxx_xx_xx_add_new_columns_to_hotels_table.php --}}
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddNewColumnsToHotelsTable extends Migration
{
    public function up()
    {
        Schema::table('hotels', function (Blueprint $table) {
            // Add star rating column (if not exists)
            if (!Schema::hasColumn('hotels', 'star_rating')) {
                $table->integer('star_rating')->default(3)->after('price');
            }
            
            // Amenities columns
            if (!Schema::hasColumn('hotels', 'wifi')) {
                $table->boolean('wifi')->default(false)->after('pdf_url');
            }
            if (!Schema::hasColumn('hotels', 'parking')) {
                $table->boolean('parking')->default(false)->after('wifi');
            }
            if (!Schema::hasColumn('hotels', 'restaurant')) {
                $table->boolean('restaurant')->default(false)->after('parking');
            }
            if (!Schema::hasColumn('hotels', 'swimming_pool')) {
                $table->boolean('swimming_pool')->default(false)->after('restaurant');
            }
            if (!Schema::hasColumn('hotels', 'gym')) {
                $table->boolean('gym')->default(false)->after('swimming_pool');
            }
            if (!Schema::hasColumn('hotels', 'spa')) {
                $table->boolean('spa')->default(false)->after('gym');
            }
            if (!Schema::hasColumn('hotels', 'room_service')) {
                $table->boolean('room_service')->default(false)->after('spa');
            }
            if (!Schema::hasColumn('hotels', 'airport_shuttle')) {
                $table->boolean('airport_shuttle')->default(false)->after('room_service');
            }
            
            // Additional Info columns
            if (!Schema::hasColumn('hotels', 'check_in_time')) {
                $table->string('check_in_time')->nullable()->after('airport_shuttle');
            }
            if (!Schema::hasColumn('hotels', 'check_out_time')) {
                $table->string('check_out_time')->nullable()->after('check_in_time');
            }
            if (!Schema::hasColumn('hotels', 'cancellation_policy')) {
                $table->string('cancellation_policy')->nullable()->after('check_out_time');
            }
            
            // Gallery images (JSON column for multiple images)
            if (!Schema::hasColumn('hotels', 'gallery_images')) {
                $table->json('gallery_images')->nullable()->after('image_url');
            }
        });
    }

    public function down()
    {
        Schema::table('hotels', function (Blueprint $table) {
            $table->dropColumn([
                'star_rating',
                'wifi',
                'parking',
                'restaurant',
                'swimming_pool',
                'gym',
                'spa',
                'room_service',
                'airport_shuttle',
                'check_in_time',
                'check_out_time',
                'cancellation_policy',
                'gallery_images'
            ]);
        });
    }
}