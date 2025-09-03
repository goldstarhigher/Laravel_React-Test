<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\MusicController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Public routes
Route::get('/musics/top5', [MusicController::class, 'top5']);
Route::get('/musics/others', [MusicController::class, 'others']);
Route::post('/musics', [MusicController::class, 'store']);

// Authentication routes
Route::post('/auth/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth routes
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);
    
    // Music management routes (admin only)
    Route::middleware('admin')->group(function () {
        Route::get('/musics/pending', [MusicController::class, 'pending']);
        Route::get('/musics/{music}', [MusicController::class, 'show']);
        Route::put('/musics/{music}', [MusicController::class, 'update']);
        Route::delete('/musics/{music}', [MusicController::class, 'destroy']);
        Route::post('/musics/{music}/approve', [MusicController::class, 'approve']);
        Route::post('/musics/{music}/reject', [MusicController::class, 'reject']);
        Route::post('/auth/register', [AuthController::class, 'register']);
    });
}); 