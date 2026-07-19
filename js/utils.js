// ==========================================
// Badge Icons
// ==========================================

export function getBadgeIcon(badge){

    switch(badge){

        case "Hot Deal":
            return "🔥";

        case "Best Seller":
            return "⭐";

        case "New Arrival":
            return "🆕";

        case "Premium Pick":
            return "💎";

        default:
            return "🏷️";

    }

}

// ==========================================
// Badge Classes
// ==========================================

export function getBadgeClass(badge){

    switch(badge){

        case "Hot Deal":
            return "hot";

        case "Best Seller":
            return "best";

        case "New Arrival":
            return "new";

        case "Premium Pick":
            return "premium";

        default:
            return "";

    }

}

// ==========================================
// Format Price
// ==========================================

export function formatPrice(price){

    return Number(price).toLocaleString();

}