<?php

namespace Modules\Admin\Http\Controllers;

use Illuminate\Routing\Controller;
use Inertia\Inertia;
use App\Models\User;
use Modules\Admin\Http\Requests\UserRequest;
use Modules\Admin\Contracts\Services\UserServiceInterface;
use Illuminate\Http\RedirectResponse;

class UserController extends Controller
{
    public function __construct(protected UserServiceInterface $service)
    {
        // Apply authentication and role check to the entire resource
        $this->middleware(['auth', 'role:admin']); 

        // Apply specific permission checks to CRUD actions
        $this->middleware('permission:view user management')->only('index');
        $this->middleware('permission:create user')->only(['create', 'store']);
        $this->middleware('permission:edit user')->only(['edit', 'update']);
        $this->middleware('permission:delete user')->only('destroy');
    }

    /**
     * Display a listing of the resource (Users).
     */
    public function index()
    {
        $data = $this->service->getUsersAndRoles();
        
        return Inertia::render('Admin::Users/Index', [
            'users' => $data['users'],
            'roles' => $data['roles'],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $roles = $this->service->getUsersAndRoles()['roles'];
        
        return Inertia::render('Admin::Users/Create', [
            'roles' => $roles,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(UserRequest $request): RedirectResponse // <-- Unified Request
    {
        $dto = $request->getDTO(); // <-- Get DTO from the request
        $this->service->store($dto);

        return redirect()->route('admin.users.index')->with('success', 'User created successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(User $user)
    {
        $roles = $this->service->getUsersAndRoles()['roles'];
        
        // Pass the user's current role name
        $user->current_role = $user->getRoleNames()->first();

        return Inertia::render('Admin::Users/Edit', [
            'user' => $user,
            'roles' => $roles,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UserRequest $request, User $user): RedirectResponse
    {
        $dto = $request->getDTO(); 
        $this->service->update($user, $dto);

        return redirect()->route('admin.users.index')->with('success', 'User updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user): RedirectResponse
    {
        try {
            $this->service->destroy($user);
            return redirect()->route('admin.users.index')->with('success', 'User deleted successfully.');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', $e->getMessage());
        }
    }
}