<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Request;

class UserResource extends JsonResource
{
	/**
	 * Transform the resource into an array.
	 *
	 * @return array<string, mixed>
	 */
	public function toArray(Request $request): array
	{
		return [
			'id' => $this->id,
			'firstName' => $this->first_name,
			'lastName' => $this->last_name,
			'fullName' => $this->full_name,
			'email' => $this->email,
			'emailVerifiedAt' => $this->email_verified_at,
			'contactNumber' => $this->contact_number,
			'address' => $this->address,
			'isActive' => $this->is_active,
			'createdAt' => $this->created_at->format('m/d/Y'),
			'roles' => RoleResource::collection($this->roles),
		];
	}
}
