<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\User;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Music>
 */
class MusicFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(3),
            'youtube_url' => 'https://www.youtube.com/watch?v=' . fake()->regexify('[A-Za-z0-9_-]{11}'),
            'thumbnail_url' => fake()->imageUrl(640, 480, 'music'),
            'views' => fake()->numberBetween(1000, 1000000),
            'is_approved' => fake()->boolean(70), // 70% chance of being approved
            'position' => null,
            'suggested_by' => User::factory(),
            'approved_by' => null,
            'approved_at' => null,
        ];
    }

    /**
     * Indicate that the music is approved.
     */
    public function approved(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_approved' => true,
            'approved_by' => User::factory()->admin(),
            'approved_at' => now(),
        ]);
    }

    /**
     * Indicate that the music is pending approval.
     */
    public function pending(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_approved' => false,
            'approved_by' => null,
            'approved_at' => null,
        ]);
    }

    /**
     * Indicate that the music is in top 5.
     */
    public function top5(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_approved' => true,
            'position' => fake()->numberBetween(1, 5),
            'approved_by' => User::factory()->admin(),
            'approved_at' => now(),
        ]);
    }
} 