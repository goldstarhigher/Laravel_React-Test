<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;
use App\Models\Music;
use Laravel\Sanctum\Sanctum;

class MusicApiTest extends TestCase
{
    use RefreshDatabase, WithFaker;

    protected function setUp(): void
    {
        parent::setUp();
        $this->artisan('migrate');
    }

    public function test_can_get_top5_musics()
    {
        // Create test musics
        Music::factory()->create(['title' => 'Music 1', 'position' => 1, 'is_approved' => true]);
        Music::factory()->create(['title' => 'Music 2', 'position' => 2, 'is_approved' => true]);
        Music::factory()->create(['title' => 'Music 3', 'position' => 3, 'is_approved' => true]);

        $response = $this->getJson('/api/musics/top5');

        $response->assertStatus(200)
                ->assertJsonStructure([
                    'success',
                    'data' => [
                        '*' => [
                            'id',
                            'title',
                            'youtube_url',
                            'position',
                            'is_approved'
                        ]
                    ]
                ]);
    }

    public function test_can_suggest_music()
    {
        $musicData = [
            'title' => 'Test Music',
            'youtube_url' => 'https://www.youtube.com/watch?v=test123'
        ];

        $response = $this->postJson('/api/musics', $musicData);

        $response->assertStatus(201)
                ->assertJsonStructure([
                    'success',
                    'message',
                    'data' => [
                        'id',
                        'title',
                        'youtube_url'
                    ]
                ]);

        $this->assertDatabaseHas('musics', [
            'title' => 'Test Music',
            'youtube_url' => 'https://www.youtube.com/watch?v=test123',
            'is_approved' => false
        ]);
    }

    public function test_admin_can_approve_music()
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $music = Music::factory()->create(['is_approved' => false]);

        Sanctum::actingAs($admin);

        $response = $this->postJson("/api/musics/{$music->id}/approve");

        $response->assertStatus(200);

        $this->assertDatabaseHas('musics', [
            'id' => $music->id,
            'is_approved' => true,
            'approved_by' => $admin->id
        ]);
    }

    public function test_admin_can_get_pending_musics()
    {
        $admin = User::factory()->create(['is_admin' => true]);
        Music::factory()->create(['is_approved' => false]);
        Music::factory()->create(['is_approved' => true]);

        Sanctum::actingAs($admin);

        $response = $this->getJson('/api/musics/pending');

        $response->assertStatus(200)
                ->assertJsonCount(1, 'data');
    }

    public function test_non_admin_cannot_access_admin_endpoints()
    {
        $user = User::factory()->create(['is_admin' => false]);
        $music = Music::factory()->create();

        Sanctum::actingAs($user);

        $response = $this->getJson('/api/musics/pending');
        $response->assertStatus(403);

        $response = $this->postJson("/api/musics/{$music->id}/approve");
        $response->assertStatus(403);
    }

    public function test_music_validation()
    {
        // Test empty title
        $response = $this->postJson('/api/musics', [
            'youtube_url' => 'https://www.youtube.com/watch?v=test123'
        ]);
        $response->assertStatus(422);

        // Test invalid YouTube URL
        $response = $this->postJson('/api/musics', [
            'title' => 'Test Music',
            'youtube_url' => 'https://invalid-url.com'
        ]);
        $response->assertStatus(422);
    }
} 