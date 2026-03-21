<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login | Uttarakhand</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        }

        body {
            display: flex;
            min-height: 100vh;
            background-color: #f8fafc;
            overflow-x: hidden;
        }

        /* Left side - Login Form */
        .login-container {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 2rem 4rem;
            max-width: 600px;
            background: white;
            box-shadow: 5px 0 15px rgba(0, 0, 0, 0.05);
            z-index: 2;
            position: relative;
        }

        .header-logo {
            display: flex;
            align-items: center;
            margin-bottom: 2.5rem;
        }

        .logo-img {
            height: 60px;
            width: auto;
            margin-right: 15px;
        }

        .logo-text {
            font-size: 1.8rem;
            font-weight: 700;
            color: #1e40af;
            letter-spacing: 0.5px;
        }

        .welcome-text {
            margin-bottom: 2rem;
        }

        .welcome-text h1 {
            font-size: 2.2rem;
            color: #1f2937;
            margin-bottom: 0.5rem;
        }

        .welcome-text p {
            color: #6b7280;
            font-size: 1rem;
        }

        /* Form Styling - Matching Laravel components */
        .form-container {
            width: 100%;
        }

        .form-group {
            margin-bottom: 1.5rem;
        }

        .input-label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
            color: #374151;
            font-size: 0.95rem;
        }

        .text-input {
            width: 100%;
            padding: 0.75rem 1rem;
            border: 1px solid #d1d5db;
            border-radius: 0.375rem;
            font-size: 1rem;
            transition: all 0.2s;
            background-color: white;
            box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        }

        .text-input:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .input-error {
            color: #dc2626;
            font-size: 0.875rem;
            margin-top: 0.25rem;
        }

        .remember-forgot-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 1.5rem;
            margin-bottom: 1.5rem;
        }

        .remember-me {
            display: flex;
            align-items: center;
        }

        .remember-me input {
            border-radius: 0.25rem;
            border: 1px solid #d1d5db;
            height: 1rem;
            width: 1rem;
            color: #3b82f6;
            margin-right: 0.5rem;
        }

        .remember-me label {
            color: #4b5563;
            font-size: 0.95rem;
        }

        .forgot-link {
            color: #6b7280;
            text-decoration: none;
            font-size: 0.95rem;
            font-weight: 500;
            transition: color 0.2s;
        }

        .forgot-link:hover {
            color: #374151;
            text-decoration: underline;
        }

        .login-button-container {
            display: flex;
            justify-content: flex-end;
            margin-top: 1.5rem;
        }

        .primary-button {
            padding: 0.75rem 1.5rem;
            background-color: #3b82f6;
            color: white;
            border: none;
            border-radius: 0.375rem;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.2s;
            box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        }

        .primary-button:hover {
            background-color: #2563eb;
        }

        .session-status {
            padding: 0.75rem 1rem;
            border-radius: 0.375rem;
            margin-bottom: 1.5rem;
            font-size: 0.95rem;
            background-color: #f0f9ff;
            color: #0369a1;
            border-left: 4px solid #0ea5e9;
        }

        /* Right side - Image */
        .image-container {
            flex: 1.5;
            background-color: #1e293b;
            position: relative;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .background-image {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            opacity: 0.9;
        }

        .image-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(to bottom right, rgba(30, 41, 59, 0.5), rgba(15, 23, 42, 0.55));
        }

        .image-content {
            position: relative;
            z-index: 1;
            color: white;
            text-align: center;
            padding: 2rem;
            max-width: 600px;
        }

        .image-title {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 1rem;
            line-height: 1.2;
        }

        .image-subtitle {
            font-size: 1.1rem;
            opacity: 0.9;
            line-height: 1.6;
        }

        /* Footer */
        .footer {
            margin-top: 2.5rem;
            text-align: center;
            color: #6b7280;
            font-size: 0.9rem;
            padding-top: 1.5rem;
            border-top: 1px solid #e5e7eb;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
            .login-container {
                padding: 2rem;
            }

            .image-title {
                font-size: 2rem;
            }
        }

        @media (max-width: 768px) {
            body {
                flex-direction: column;
            }

            .login-container {
                max-width: 100%;
                padding: 2rem 1.5rem;
                box-shadow: none;
            }

            .image-container {
                min-height: 300px;
                flex: none;
            }

            .image-content {
                padding: 1.5rem;
            }

            .image-title {
                font-size: 1.8rem;
            }
        }

        /* Additional styling for form elements */
        .mt-1 {
            margin-top: 0.25rem;
        }

        .mt-2 {
            margin-top: 0.5rem;
        }

        .mt-4 {
            margin-top: 1rem;
        }

        .block {
            display: block;
        }

        .w-full {
            width: 100%;
        }

        .inline-flex {
            display: inline-flex;
        }

        .items-center {
            align-items: center;
        }

        .ms-2 {
            margin-left: 0.5rem;
        }

        .ms-3 {
            margin-left: 0.75rem;
        }

        .text-sm {
            font-size: 0.875rem;
        }

        .text-gray-600 {
            color: #4b5563;
        }

        .underline {
            text-decoration: underline;
        }

        .rounded-md {
            border-radius: 0.375rem;
        }

        .focus\:outline-none:focus {
            outline: none;
        }

        .focus\:ring-2:focus {
            box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
        }

        .focus\:ring-offset-2:focus {
            box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
        }

        .focus\:ring-indigo-500:focus {
            box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
        }

        .hover\:text-gray-900:hover {
            color: #111827;
        }
    </style>
</head>

<body>
    <!-- Left Side - Login Form -->
    <div class="login-container">
        <!-- Header with Logo -->
        <div class="header-logo">
            <img src="{{ asset('images/Uttarakhand-logo.png') }}" alt="Uttarakhand Logo" class="logo-img">
            <div class="logo-text">Yatrakosh</div>
        </div>

        <!-- Welcome Text -->
        <div class="welcome-text">
            <h1>Welcome Back</h1>
        </div>
        <!-- Login Form -->
        <form class="form-container" method="POST" action="{{ route('login') }}">
            @csrf

            <!-- Email Address -->
            <div class="form-group">
                <label class="input-label" for="email">Email</label>
                <input id="email" class="text-input block mt-1 w-full" type="email" name="email"
                    value="{{ old('email') }}" required autofocus autocomplete="username" />
                <div class="input-error mt-2">
                    <!-- Error messages for email -->
                    @if($errors->has('email'))
                        {{ $errors->first('email') }}
                    @endif
                </div>
            </div>

            <!-- Password -->
            <div class="form-group">
                <label class="input-label" for="password">Password</label>
                <input id="password" class="text-input block mt-1 w-full" type="password" name="password" required
                    autocomplete="current-password" />
                <div class="input-error mt-2">
                    <!-- Error messages for password -->
                    @if($errors->has('password'))
                        {{ $errors->first('password') }}
                    @endif
                </div>
            </div>

            <!-- Remember Me -->
            <div class="remember-forgot-container">
                <div class="remember-me">
                    <input id="remember_me" type="checkbox" name="remember">
                    <label for="remember_me" class="text-sm text-gray-600">Remember me</label>
                </div>

                @if (Route::has('password.request'))
                    <a class="forgot-link" href="{{ route('password.request') }}">
                        Forgot your password?
                    </a>
                @endif
            </div>

            <!-- Submit Button -->
            <div class="login-button-container">
                <button type="submit" class="primary-button ms-3">
                    Log in
                </button>
            </div>
        </form>

        <!-- Footer -->
        <div class="footer">
            © {{ date('Y') }} Yatrakosh. All rights reserved.
        </div>
    </div>

    <!-- Right Side - Image -->
    <div class="image-container">
        <!-- Background Image -->
        <img src="{{ asset('images/bg2.jpg') }}" alt="Uttarakhand Landscape" class="background-image">

        <!-- Overlay -->
        <div class="image-overlay"></div>

        <!-- Content on Image -->
        <div class="image-content">

            <p class="image-subtitle">
                Some journeys don’t change the place you’re in,
                they change the person who arrives back.
            </p>
        </div>
    </div>
</body>

</html>