<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'message' => 'Tião Carreiro e Pardinho - Top 5 API',
        'version' => '2.0',
        'status' => 'running'
    ]);
}); 