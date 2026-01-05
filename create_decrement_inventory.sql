-- Function to decrement inventory stock_quantity
CREATE OR REPLACE FUNCTION decrement_inventory(item_id UUID, amount INTEGER)
RETURNS void AS $$
BEGIN
    UPDATE inventory_items
    SET stock_quantity = stock_quantity - amount,
        updated_at = NOW()
    WHERE id = item_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
