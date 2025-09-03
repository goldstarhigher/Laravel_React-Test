<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Rate Limiting
    |--------------------------------------------------------------------------
    |
    | Here you may configure the rate limiting options for your application.
    | You may configure the rate limiting for different types of requests
    | and customize the throttling behavior.
    |
    */

    'api' => [
        'throttle' => '60,1',
        'expires' => 60,
    ],

    'web' => [
        'throttle' => '60,1',
        'expires' => 60,
    ],

]; 