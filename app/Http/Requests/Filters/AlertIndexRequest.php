<?php

namespace App\Http\Requests\Filters;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class AlertIndexRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'severity' => ['nullable', 'string', Rule::in(['low', 'medium', 'high', 'critical'])],
            'status' => ['nullable', 'string', Rule::in(['open', 'monitoring', 'resolved'])],
            'search' => ['nullable', 'string', 'max:120'],
        ];
    }
}
