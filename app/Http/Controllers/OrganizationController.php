<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreOrganizationRequest;
use App\Models\Organization;
use Inertia\Inertia;

class OrganizationController extends Controller
{
    /**
     * Display the organization profile.
     */
    public function index()
    {
        $organization = Organization::first();

        return Inertia::render('organization/index', [
            'organization' => $organization,
        ]);
    }

    /**
     * Show the form for creating or editing organization.
     */
    public function create()
    {
        $organization = Organization::first();

        return Inertia::render('organization/create', [
            'organization' => $organization,
        ]);
    }

    /**
     * Store or update the organization information.
     */
    public function store(StoreOrganizationRequest $request)
    {
        $data = $request->validated();

        // Handle logo upload
        if ($request->hasFile('logo')) {
            $data['logo'] = $request->file('logo')->store('logos', 'public');
        }

        $organization = Organization::first();

        if ($organization) {
            // Delete old logo if uploading new one
            if ($request->hasFile('logo') && $organization->logo) {
                \Storage::disk('public')->delete($organization->logo);
            }
            $organization->update($data);
        } else {
            Organization::create($data);
        }

        return redirect()->route('organization.index')
            ->with('success', 'Informasi organisasi berhasil disimpan.');
    }
}