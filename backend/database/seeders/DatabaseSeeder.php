<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Music;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Criar usuário admin
        $admin = User::create([
            'name' => 'Administrador',
            'email' => 'admin@techpines.com.br',
            'password' => Hash::make('password'),
            'is_admin' => true,
        ]);

        // Criar músicas iniciais do Tião Carreiro e Pardinho
        $musics = [
            [
                'title' => 'Boi Soberano',
                'youtube_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'thumbnail_url' => 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                'views' => 1500000,
                'is_approved' => true,
                'position' => 1,
                'approved_by' => $admin->id,
                'approved_at' => now(),
            ],
            [
                'title' => 'Pagode em Brasília',
                'youtube_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'thumbnail_url' => 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                'views' => 1200000,
                'is_approved' => true,
                'position' => 2,
                'approved_by' => $admin->id,
                'approved_at' => now(),
            ],
            [
                'title' => 'Chico Mineiro',
                'youtube_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'thumbnail_url' => 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                'views' => 980000,
                'is_approved' => true,
                'position' => 3,
                'approved_by' => $admin->id,
                'approved_at' => now(),
            ],
            [
                'title' => 'Rei do Gado',
                'youtube_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'thumbnail_url' => 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                'views' => 850000,
                'is_approved' => true,
                'position' => 4,
                'approved_by' => $admin->id,
                'approved_at' => now(),
            ],
            [
                'title' => 'Boiadeiro Errante',
                'youtube_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'thumbnail_url' => 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                'views' => 720000,
                'is_approved' => true,
                'position' => 5,
                'approved_by' => $admin->id,
                'approved_at' => now(),
            ],
            [
                'title' => 'Viola Quebrada',
                'youtube_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'thumbnail_url' => 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                'views' => 650000,
                'is_approved' => true,
                'position' => 6,
                'approved_by' => $admin->id,
                'approved_at' => now(),
            ],
            [
                'title' => 'Sertão em Desespero',
                'youtube_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'thumbnail_url' => 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
                'views' => 580000,
                'is_approved' => true,
                'position' => 7,
                'approved_by' => $admin->id,
                'approved_at' => now(),
            ],
        ];

        foreach ($musics as $music) {
            Music::create($music);
        }
    }
} 