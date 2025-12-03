<?php

namespace App\Http\Responses;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Laravel\Fortify\Contracts\LoginResponse;
use Symfony\Component\HttpFoundation\Response;

class LoginRedirector implements LoginResponse
{
    public function toResponse($request): Response
    {
        $user = Auth::user();

        if (!$user) {
            return redirect()->route('login');
        }

        // FIX: Use your EXACT role names here
        if ($user->hasRole('admin')) {
            $redirectPath = route('admin.dashboard');
        } 
        // elseif ($user->hasRole('manager')) {
        //     $redirectPath = route('manager.dashboard');
        // } elseif ($user->hasRole('cashier')) {
        //     $redirectPath = route('cashier.dashboard');
        // } 
        else {
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return $request->wantsJson()
                ? new JsonResponse(['message' => 'Unauthorized role.'], 403)
                : redirect()->route('login')->withErrors([
                    'email' => 'Your role does not have permission.'
                ]);
        }

        return $request->wantsJson()
            ? new JsonResponse(['redirect' => $redirectPath])
            : redirect()->intended($redirectPath);
    }
}
