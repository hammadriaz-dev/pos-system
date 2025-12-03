    <?php

    use Illuminate\Support\Facades\Route;
    use Inertia\Inertia;
    use Laravel\Fortify\Features;

    Route::get('/', function () {
        return Inertia::render('welcome', [
            'canRegister' => Features::enabled(Features::registration()),
        ]);
    })->name('home');


    use Laravel\Fortify\Contracts\LoginResponse;

    Route::get('/redirect-after-login', function () {
        return app(LoginResponse::class)->toResponse(request());
    });


    Route::middleware(['auth', 'verified'])->group(function () {});

    require __DIR__ . '/settings.php';
