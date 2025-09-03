<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Music;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;

class MusicController extends Controller
{
    /**
     * Display a listing of the top 5 musics.
     */
    public function top5(): JsonResponse
    {
        $musics = Music::top5()->get();
        
        return response()->json([
            'success' => true,
            'data' => $musics
        ]);
    }

    /**
     * Display a listing of other musics with pagination.
     */
    public function others(Request $request): JsonResponse
    {
        $perPage = $request->get('per_page', 10);
        $musics = Music::others()->paginate($perPage);
        
        return response()->json([
            'success' => true,
            'data' => $musics
        ]);
    }

    /**
     * Display a listing of pending musics (admin only).
     */
    public function pending(): JsonResponse
    {
        if (!Auth::user()?->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        $musics = Music::pending()->get();
        
        return response()->json([
            'success' => true,
            'data' => $musics
        ]);
    }

    /**
     * Store a newly created music suggestion.
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'youtube_url' => 'required|url|regex:/^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $music = Music::create([
            'title' => $request->title,
            'youtube_url' => $request->youtube_url,
            'suggested_by' => Auth::id(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Music suggestion created successfully',
            'data' => $music
        ], 201);
    }

    /**
     * Display the specified music.
     */
    public function show(Music $music): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $music
        ]);
    }

    /**
     * Update the specified music (admin only).
     */
    public function update(Request $request, Music $music): JsonResponse
    {
        if (!Auth::user()?->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:255',
            'youtube_url' => 'sometimes|required|url|regex:/^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/',
            'position' => 'sometimes|required|integer|min:1',
            'is_approved' => 'sometimes|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $data = $request->only(['title', 'youtube_url', 'position', 'is_approved']);
        
        if (isset($data['is_approved']) && $data['is_approved']) {
            $data['approved_by'] = Auth::id();
            $data['approved_at'] = now();
        }

        $music->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Music updated successfully',
            'data' => $music
        ]);
    }

    /**
     * Remove the specified music (admin only).
     */
    public function destroy(Music $music): JsonResponse
    {
        if (!Auth::user()?->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        $music->delete();

        return response()->json([
            'success' => true,
            'message' => 'Music deleted successfully'
        ]);
    }

    /**
     * Approve a music suggestion (admin only).
     */
    public function approve(Music $music): JsonResponse
    {
        if (!Auth::user()?->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        $music->update([
            'is_approved' => true,
            'approved_by' => Auth::id(),
            'approved_at' => now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Music approved successfully',
            'data' => $music
        ]);
    }

    /**
     * Reject a music suggestion (admin only).
     */
    public function reject(Music $music): JsonResponse
    {
        if (!Auth::user()?->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        $music->delete();

        return response()->json([
            'success' => true,
            'message' => 'Music rejected and deleted successfully'
        ]);
    }
} 