<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Http\Requests\StoreProductRequest;
use App\Http\Resources\ProductResource;
use App\Http\Requests\UpdateProductRequest;
use Exception;
use Illuminate\Support\Facades\Auth;


class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $query =  Product::query();

        $sortField = request("sort_field", 'created_at');
        $sortDirection = request("sort_direction", "desc");

        if (request("name")) {
            $query->where("name", "like", "%" . request("name") . "%");
        }

        $products = $query->orderBy($sortField, $sortDirection)
            ->paginate(5)->onEachSide(1);

        return inertia("Product/Index", [
            'products' => ProductResource::collection(resource: $products),
            'queryParams' => request()->query() ? : null,
            'success' => session('success'),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return inertia("Product/Create");
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreProductRequest $request)
    {
        try {
            $data = $request->validated();
            $data['category_id'] = 1;
            $data['created_by'] = Auth::id();
            $data['updated_by'] = Auth::id();
        
            Product::create($data);

            return to_route('product.index')
                ->with('success', 'Project was created');
        }
        catch(Exception $e) {
            return inertia('Error', [
                'message' => 'An unexpected error occurred. Please try again. ' + $e,
            ])->withStatus(500); // Internal Server Error
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        return inertia("Product/Show", 
        [
            'product' => new ProductResource($product),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        return inertia('Product/Edit', [
            'product' => new ProductResource($product),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProductRequest $request, Product $product)
    {
        try {
            $data = $request->validated();
            $data['updated_by'] = Auth::id();
            $product->update($data);

            return to_route('product.index')
            ->with('success', "Project \"$product->name\" was updated");
        }
        catch(Exception $e) {
            return inertia('Error', [
                'message' => 'An unexpected error occurred. Please try again.' + $e,
            ])->withStatus(500);
        }
       
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        try {
            $name = $product->name;
            $product->delete();
            return to_route('product.index')
                ->with('success', "Project \"$name\" was deleted");
        }
        catch(Exception $e) {
            return inertia('Error', [
                'message' => 'An unexpected error occurred. Please try again. ' + $e,
            ])->withStatus(500);
        }
    }
}
