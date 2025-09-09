<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Carbon\Carbon;

class ProductResource extends JsonResource
{
    public static $wrap = false;
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            "id" => $this->id,
            // "category_id" => $this->category_id,
            "name" => $this->name,
            "price" => $this->price,
            "image_path" => $this->image_path,
            "is_active" => $this->is_active,
            // "created_by" => new UserResource($this->created_by),
            "created_at" =>(new Carbon( $this->created_at)) ->format('Y-m-d'),
        ];
    }
}
