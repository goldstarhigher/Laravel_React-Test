<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Music extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'youtube_url',
        'thumbnail_url',
        'views',
        'is_approved',
        'suggested_by',
        'approved_by',
        'approved_at',
        'position'
    ];

    protected $casts = [
        'is_approved' => 'boolean',
        'approved_at' => 'datetime',
        'views' => 'integer',
        'position' => 'integer'
    ];

    /**
     * Get the user who suggested this music
     */
    public function suggester(): BelongsTo
    {
        return $this->belongsTo(User::class, 'suggested_by');
    }

    /**
     * Get the user who approved this music
     */
    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    /**
     * Scope to get only approved musics
     */
    public function scopeApproved($query)
    {
        return $query->where('is_approved', true);
    }

    /**
     * Scope to get only pending musics
     */
    public function scopePending($query)
    {
        return $query->where('is_approved', false);
    }

    /**
     * Scope to get top 5 musics
     */
    public function scopeTop5($query)
    {
        return $query->approved()->orderBy('position')->limit(5);
    }

    /**
     * Scope to get other musics (6th onwards)
     */
    public function scopeOthers($query)
    {
        return $query->approved()->where('position', '>', 5);
    }

    /**
     * Extract YouTube video ID from URL
     */
    public function getYoutubeVideoIdAttribute(): ?string
    {
        $pattern = '/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i';
        
        if (preg_match($pattern, $this->youtube_url, $matches)) {
            return $matches[1];
        }
        
        return null;
    }

    /**
     * Get embed URL for YouTube
     */
    public function getEmbedUrlAttribute(): string
    {
        $videoId = $this->youtube_video_id;
        return $videoId ? "https://www.youtube.com/embed/{$videoId}" : '';
    }
} 