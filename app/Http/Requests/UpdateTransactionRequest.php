<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTransactionRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'category_id' => 'required|exists:transaction_categories,id',
            'description' => 'required|string|max:255',
            'amount' => 'required|numeric|min:0.01',
            'transaction_date' => 'required|date|before_or_equal:today',
            'notes' => 'nullable|string|max:1000',
            'receipt_file' => 'nullable|file|mimes:jpeg,png,pdf|max:2048',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'category_id.required' => 'Kategori transaksi harus dipilih.',
            'category_id.exists' => 'Kategori transaksi tidak valid.',
            'description.required' => 'Deskripsi transaksi harus diisi.',
            'description.max' => 'Deskripsi tidak boleh lebih dari 255 karakter.',
            'amount.required' => 'Jumlah transaksi harus diisi.',
            'amount.numeric' => 'Jumlah harus berupa angka.',
            'amount.min' => 'Jumlah harus lebih dari 0.',
            'transaction_date.required' => 'Tanggal transaksi harus diisi.',
            'transaction_date.date' => 'Format tanggal tidak valid.',
            'transaction_date.before_or_equal' => 'Tanggal transaksi tidak boleh lebih dari hari ini.',
            'notes.max' => 'Catatan tidak boleh lebih dari 1000 karakter.',
            'receipt_file.file' => 'File bukti harus berupa file.',
            'receipt_file.mimes' => 'File bukti harus berformat JPEG, PNG, atau PDF.',
            'receipt_file.max' => 'Ukuran file bukti tidak boleh lebih dari 2MB.',
        ];
    }
}