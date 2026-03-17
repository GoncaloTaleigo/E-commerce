<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});


Route::get('/api/users', function () {
    return [
        ["name" => "John"],
        ["name" => "Jane"]
    ];
});