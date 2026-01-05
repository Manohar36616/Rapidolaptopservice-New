DO $$ 
BEGIN 
  -- Check and add FK for technician_id if it doesn't exist
  IF NOT EXISTS (SELECT 1 FROM information_schema.table_constraints WHERE constraint_name = 'bookings_technician_id_fkey') THEN 
    ALTER TABLE bookings 
    ADD CONSTRAINT bookings_technician_id_fkey 
    FOREIGN KEY (technician_id) 
    REFERENCES technicians(id); 
  END IF;
END $$;
