/**
 * Takes an array of items and assigns them to lanes based on start/end dates.
 * This algorithm organizes items in rows to avoid date conflicts.
 * @returns an array of arrays containing items (each array represents a row).
 */
export function assignLanes(items) {
    const rows = [];
    const sortedItems = [...items].sort((a, b) => new Date(a.start) - new Date(b.start));

    sortedItems.forEach(item => {
        const itemStart = new Date(item.start);
        const itemEnd = new Date(item.end);

        let placedInRow = false;

        for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
            const row = rows[rowIndex];
            let canPlaceInRow = true;

            for (const existingItem of row) {
                const existingStart = new Date(existingItem.start);
                const existingEnd = new Date(existingItem.end);

                if (!(itemEnd <= existingStart || itemStart >= existingEnd)) {
                    canPlaceInRow = false;
                    break;
                }
            }

            if (canPlaceInRow) {
                row.push(item);
                placedInRow = true;
                break;
            }
        }

        if (!placedInRow) {
            rows.push([item]);
        }
    });

    return rows;
}