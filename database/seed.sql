-- Seed Roles
INSERT INTO roles (id, name) VALUES (1, 'CUSTOMER'), (2, 'ADMIN') ON CONFLICT DO NOTHING;

-- Seed Categories
INSERT INTO categories (id, name, slug, description, image_url) VALUES 
(1, 'New In', 'new-in', 'Latest arrivals for this season.', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop'),
(2, 'Clothing', 'clothing', 'All clothing.', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop'),
(3, 'Workwear', 'workwear', 'Professional office attire.', 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=800&auto=format&fit=crop'),
(4, 'Collections', 'collections', 'Curated collections.', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop');

-- Subcategories for Clothing
INSERT INTO categories (id, name, slug, description, parent_id) VALUES 
(5, 'Short Tops', 'short-tops', 'Stylish short tops.', 2),
(6, 'Crop Tops', 'crop-tops', 'Trendy crop tops.', 2),
(7, 'Oversized Tees', 'oversized-tees', 'Comfortable oversized tees.', 2),
(8, 'Jeans', 'jeans', 'Classic denim jeans.', 2),
(9, 'Kurties', 'kurties', 'Elegant kurties.', 2),
(10, 'Dresses', 'dresses', 'Beautiful dresses.', 2),
(11, 'Co-ord Sets', 'co-ord-sets', 'Matching co-ord sets.', 2);

-- Subcategories for Workwear
INSERT INTO categories (id, name, slug, description, parent_id) VALUES 
(12, 'Blazers', 'blazers', 'Sharp blazers.', 3),
(13, 'Formal Shirts', 'formal-shirts', 'Crisp formal shirts.', 3),
(14, 'Trousers', 'trousers', 'Tailored trousers.', 3),
(15, 'Office Dresses', 'office-dresses', 'Professional dresses.', 3),
(16, 'Pencil Skirts', 'pencil-skirts', 'Classic pencil skirts.', 3);

-- Subcategories for Collections
INSERT INTO categories (id, name, slug, description, parent_id) VALUES 
(17, 'Casual', 'casual-collection', 'Everyday casual wear.', 4),
(18, 'Party', 'party-collection', 'Glamorous party wear.', 4),
(19, 'Summer', 'summer-collection', 'Breezy summer wear.', 4),
(20, 'Ethnic', 'ethnic-collection', 'Traditional ethnic wear.', 4),
(21, 'Best Sellers', 'best-sellers', 'Our most popular items.', 4);

-- Restart sequence for categories
SELECT setval('categories_id_seq', 21, true);

-- Example Admin User (Password is 'password', assuming BCrypt, you'll need to generate a real bcrypt hash for actual use)
-- This is a placeholder hash for 'password': $2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HCGF/LqI11w6G2vI4.kKO
-- I'll insert a mock admin user for illustration, but backend auth flow should be used to create users.
-- INSERT INTO users (id, email, password_hash, first_name, last_name) VALUES ('a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d', 'admin@veloura.com', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HCGF/LqI11w6G2vI4.kKO', 'Admin', 'User');
-- INSERT INTO user_roles (user_id, role_id) VALUES ('a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d', 2);
-- Seed Collections
INSERT INTO collections (id, name, slug, description, image_url) VALUES 
(1, 'The Everyday Edit', 'everyday-edit', 'Effortless style for your daily life.', 'https://images.unsplash.com/photo-1550614000-4b95d466f914?q=80&w=800&auto=format&fit=crop'),
(2, 'Office Icons', 'office-icons', 'Power dressing, redefined.', 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=800&auto=format&fit=crop'),
(3, 'Evening Muse', 'evening-muse', 'For nights to remember.', 'https://images.unsplash.com/photo-1566207455823-74e144cb1a3a?q=80&w=800&auto=format&fit=crop'),
(4, 'Ethnic Elegance', 'ethnic-elegance', 'Traditional roots, modern expression.', 'https://images.unsplash.com/photo-1610423022564-9fc22a96a4a6?q=80&w=800&auto=format&fit=crop'),
(5, 'Weekend Escape', 'weekend-escape', 'Relaxed fits for the weekend.', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop'),
(6, 'Summer Linen', 'summer-linen', 'Breathe easy in pure linen.', 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop'),
(7, 'New Arrivals', 'new-arrivals', 'The latest additions.', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop'),
(8, 'Best Sellers', 'best-sellers', 'Our most loved pieces.', 'https://images.unsplash.com/photo-1551232864-3f0890e580d9?q=80&w=800&auto=format&fit=crop'),
(9, 'Sale Edit', 'sale-edit', 'Curated pieces on sale.', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop');

SELECT setval('collections_id_seq', 9, true);
