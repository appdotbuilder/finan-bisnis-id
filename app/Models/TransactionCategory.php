<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * App\Models\TransactionCategory
 *
 * @property int $id
 * @property string $name
 * @property string $type
 * @property string|null $description
 * @property bool $is_active
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Transaction> $transactions
 * @property-read int|null $transactions_count
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory query()
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory active()
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory ofType($type)
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereIsActive($value)
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereType($value)
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereUpdatedAt($value)
 * @method static \Database\Factories\TransactionCategoryFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class TransactionCategory extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'type',
        'description',
        'is_active',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_active' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the transactions for the category.
     */
    public function transactions(): HasMany
    {
        return $this->hasMany(Transaction::class, 'category_id');
    }

    /**
     * Scope a query to only include active categories.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope a query to only include categories of a specific type.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $type
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeOfType($query, $type)
    {
        return $query->where('type', $type);
    }
}