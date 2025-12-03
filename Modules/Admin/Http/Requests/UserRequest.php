<?php

namespace Modules\Admin\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Modules\Admin\DTO\UserDTO;

/**
 * Handles validation and authorization for both creating (POST) and
 * updating (PUT/PATCH) users, differentiating rules based on the request method.
 */
class UserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        if ($this->isMethod('POST')) {
            // Check for 'create user' permission for store action
            return $this->user()->can('create user');
        }

        if ($this->isMethod('PUT') || $this->isMethod('PATCH')) {
            // Check for 'edit user' permission for update action
            return $this->user()->can('edit user');
        }

        return false;
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        $rules = [
            'name' => ['required', 'string', 'max:255'],
            'role' => ['required', 'string', 'exists:roles,name'],
        ];

        if ($this->isMethod('POST')) {
            // Rules for User Creation (Store)
            $rules['email'] = ['required', 'email', 'max:255', 'unique:users,email'];
            $rules['password'] = ['required', 'string', 'min:8', 'confirmed'];
        }

        if ($this->isMethod('PUT') || $this->isMethod('PATCH')) {
            // Rules for User Update (Edit)
            $userId = $this->route('user')->id;

            $rules['email'] = [
                'required',
                'email',
                'max:255',
                // Ignore the current user's email when checking uniqueness
                Rule::unique('users', 'email')->ignore($userId),
            ];
            // Password is optional during update
            $rules['password'] = ['nullable', 'string', 'min:8', 'confirmed'];
        }

        return $rules;
    }

    /**
     * Custom error messages
     */
    public function messages(): array
    {
        return [
            'name.required' => 'The name is required.',
            'email.required' => 'The email is required.',
            'email.unique' => 'This email is already taken.',
            'password.required' => 'The password is required.',
            'password.min' => 'The password must be at least 8 characters.',
            'password.confirmed' => 'The password confirmation does not match.',
            'role.required' => 'The role is required.',
            'role.exists' => 'The selected role does not exist.',
        ];
    }

    /**
     * Map validated request data to DTO
     */
    public function getDTO(): UserDTO
    {
        // For updates, password can be null if not provided
        $password = $this->input('password') ?: null; 

        return UserDTO::create(
            name: $this->input('name'),
            email: $this->input('email'),
            password: $password,
            role: $this->input('role'),
        );
    }
}