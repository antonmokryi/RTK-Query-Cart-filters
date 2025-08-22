export function switchSort(data, sortBy) {
    let sorted = [...data]
    switch (sortBy) {
        case 'За замовчуванням':
            return sorted
        case "За ціною ↑":
            return sorted.sort((a, b) => a.price - b.price )
        case "За ціною ↓":
            return sorted.sort((a, b) => b.price - a.price )
        case "За популярністю":
            return sorted.sort((a, b) => b.reviewsCount - a.reviewsCount )
        default:
            return sorted
    }
}