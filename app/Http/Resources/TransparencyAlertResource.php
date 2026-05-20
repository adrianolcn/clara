<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin array<string, mixed> */
class TransparencyAlertResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this['id'],
            'title' => $this['title'],
            'description' => $this['description'],
            'severity' => $this['severity'],
            'severity_label' => $this['severity_label'],
            'type' => $this['type'],
            'type_label' => $this['type_label'],
            'status' => $this['status'],
            'status_label' => $this['status_label'],
            'detected_at' => $this['detected_at'],
            'municipality' => $this['municipality'],
        ];
    }
}
