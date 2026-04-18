{{-- database/migrations/xxxx_xx_xx_seed_website_settings.php --}}
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\WebsiteSetting;

class SeedWebsiteSettings extends Migration
{
    public function up()
    {
        $settings = [
            [
                'key' => 'contact_us',
                'title' => 'Contact Us',
                'slug' => 'contact-us',
                'content' => '<h2>Get in Touch</h2><p>We would love to hear from you. Please reach out to us with any questions or inquiries.</p>',
                'order' => 1,
            ],
            [
                'key' => 'booking_guide',
                'title' => 'Booking Guide',
                'slug' => 'booking-guide',
                'content' => '<h2>How to Book Your Stay</h2><p>Follow our simple guide to book your perfect retreat.</p>',
                'order' => 2,
            ],
            [
                'key' => 'faqs',
                'title' => 'FAQs',
                'slug' => 'faqs',
                'content' => '<h2>Frequently Asked Questions</h2><p>Find answers to common questions about our services.</p>',
                'order' => 3,
            ],
            [
                'key' => 'privacy_policy',
                'title' => 'Privacy Policy',
                'slug' => 'privacy-policy',
                'content' => '<h2>Privacy Policy</h2><p>Learn how we protect your personal information.</p>',
                'order' => 4,
            ],
            [
                'key' => 'terms_of_service',
                'title' => 'Terms of Service',
                'slug' => 'terms-of-service',
                'content' => '<h2>Terms of Service</h2><p>Please read our terms and conditions carefully.</p>',
                'order' => 5,
            ],
        ];

        foreach ($settings as $setting) {
            WebsiteSetting::create($setting);
        }
    }

    public function down()
    {
        WebsiteSetting::truncate();
    }
}