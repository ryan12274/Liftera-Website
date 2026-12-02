ALTER TABLE product_reviews ADD COLUMN provided_sample INTEGER NOT NULL DEFAULT 0 CHECK(provided_sample IN (0,1));
