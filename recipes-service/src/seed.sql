-- TasteCameroon: recipes-service schema + seed data (corrected regional dishes)

CREATE TABLE IF NOT EXISTS regions (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  image_url TEXT
);

CREATE TABLE IF NOT EXISTS recipes (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  region_id INTEGER REFERENCES regions(id),
  ingredients TEXT[] NOT NULL,
  preparation TEXT NOT NULL,
  cook_time_minutes INTEGER,
  category VARCHAR(50),
  image_url TEXT,
  cultural_note TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO regions (name, description, image_url) VALUES
('Littoral', 'Coastal region, home to Douala; cuisine built on leafy greens, fish and palm oil.', '/images/regions/littoral.jpg'),
('West', 'Grassfields highlands; hearty steamed and stewed dishes tied to Bamileke tradition.', '/images/regions/west.jpg'),
('Northwest', 'Home to Achu and palace cuisine, built around pounded cocoyam and yellow soup.', '/images/regions/northwest.jpg'),
('Southwest', 'Forest and coastal blend; Eru with waterfufu is the signature dish.', '/images/regions/southwest.jpg'),
('Centre', 'Home to Yaounde; Beti/Ewondo cuisine built on okok leaves, palm nut and peanut paste.', '/images/regions/centre.jpg'),
('North', 'Sahel-influenced, Peul-rooted cuisine; sauce Folere and millet couscous are daily staples.', '/images/regions/north.jpg'),
('Far North', 'Arid region; millet couscous (boule de mil) is the daily staple.', '/images/regions/far-north.jpg'),
('Adamawa', 'Pastoral highlands; millet and beef dishes shared with the northern regions.', '/images/regions/adamawa.jpg'),
('East', 'Forest region bordering Congo; leafy stews with peanut paste and bushmeat.', '/images/regions/east.jpg'),
('South', 'Equatorial forest, home to Bassa and Boulou traditions; peanut paste cakes wrapped in banana leaves.', '/images/regions/south.jpg')
ON CONFLICT (name) DO NOTHING;

INSERT INTO recipes (name, region_id, ingredients, preparation, cook_time_minutes, category, image_url, cultural_note) VALUES

('Okok', (SELECT id FROM regions WHERE name='Centre'),
  ARRAY['Okok leaves', 'Palm nut pulp', 'Ground peanuts / peanut paste', 'Salt', 'Water'],
  'Shred the okok leaves finely. Combine with palm nut pulp and peanut paste, then simmer together slowly until the mixture thickens into a smooth, rich sauce.',
  90, 'Main dish', '/images/recipes/okok.jpg',
  'A signature Beti/Ewondo dish from the Centre region made from okok leaves, palm nut pulp and peanut paste, traditionally served with cassava.'),

('Ndole', (SELECT id FROM regions WHERE name='Littoral'),
  ARRAY['Ndole leaves (bitter leaf, spinach family)', 'Ground peanuts', 'Smoked fish', 'Beef or shrimp', 'Crayfish', 'Palm oil', 'Onion', 'Garlic'],
  'Wash and boil the ndole leaves to reduce bitterness. Blend peanuts into a smooth paste. Saute onion and garlic in palm oil, add meat and smoked fish, then stir in the peanut paste and leaves. Simmer slowly until the sauce thickens -- this dish takes time to prepare properly.',
  120, 'Main dish', '/images/recipes/ndole.jpg',
  'The most widely known dish of the Littoral region, made from leaves in the spinach family cooked in peanut paste. Served with plantain, rice, macabo, tubers, or cassava.'),

('Koki', (SELECT id FROM regions WHERE name='West'),
  ARRAY['Black-eyed peas', 'Palm oil', 'Crayfish', 'Salt', 'Banana leaves'],
  'Peel and blend black-eyed peas into a paste. Mix with palm oil, crayfish and salt. Wrap in banana leaves and steam for about an hour until firm.',
  75, 'Side dish', '/images/recipes/koki.jpg',
  'A steamed bean cake from the West region. Some households also prepare a yellow-soup-style dish for special occasions -- the West has more than one culinary tradition worth exploring.'),

('Achu', (SELECT id FROM regions WHERE name='Northwest'),
  ARRAY['Cocoyam (pounded)', 'Palm oil', 'Meat', 'Salt', 'Ground spices'],
  'Boil and pound cocoyam into a smooth swallow. Prepare the yellow soup by combining palm oil, salt, ground spices and meat, simmered together until rich and fragrant. Serve the pounded cocoyam with the yellow soup poured over it.',
  120, 'Main dish', '/images/recipes/achu.jpg',
  'A pounded cocoyam dish from the Northwest, always served with its iconic yellow soup made from palm oil, salt, spices and meat -- closely tied to Northwest palace tradition.'),

('Eru', (SELECT id FROM regions WHERE name='Southwest'),
  ARRAY['Eru leaves', 'Waterleaf (spinach family)', 'Palm oil', 'Smoked fish', 'Beef or kanda (cow skin)', 'Crayfish'],
  'Shred the eru leaves finely. Boil the waterleaf, then combine both leaves with palm oil, smoked fish, crayfish and your choice of meat or kanda. Simmer until the leaves are tender and the flavors combine -- this dish takes real patience to get right.',
  90, 'Main dish', '/images/recipes/eru.jpg',
  'A labor-intensive Southwest dish combining eru leaves and waterleaf, always served with waterfufu (a cassava-based swallow).'),

('Boule de mil, sauce Folere', (SELECT id FROM regions WHERE name='North'),
  ARRAY['Millet flour', 'Folere leaves (oseille / hibiscus sabdariffa)', 'Beef', 'Tomato', 'Onion', 'Peanut paste', 'Dried fish', 'Vegetable oil'],
  'For the boule: whisk millet flour into boiling water, stirring until it forms a smooth, firm ball. For the sauce: soak the chopped folere leaves briefly to reduce their tartness, then simmer them alone for 15 minutes. Separately, brown the diced beef with onion and tomato in oil, add dried fish, then combine with the cooked folere leaves. Stir in diluted peanut paste and simmer another 10 minutes. Serve the sauce over or beside the millet ball.',
  85, 'Main dish', '/images/recipes/boule-de-mil.jpg',
  'A Peul-rooted dish from the North: tangy folere (oseille) leaf sauce with beef and peanut paste, eaten with millet couscous -- a staple across the region.'),

('Boule de mil', (SELECT id FROM regions WHERE name='Far North'),
  ARRAY['Millet flour', 'Water', 'Beef', 'Corn', 'Sorghum'],
  'Bring water to a boil and gradually whisk in millet flour, stirring continuously until it forms a smooth, firm ball. Serve with beef, corn or sorghum.',
  45, 'Staple', '/images/recipes/boule-de-mil.jpg',
  'A staple of the Far North, made from millet flour and shared across the three northern regions.'),

('Boule de mil', (SELECT id FROM regions WHERE name='Adamawa'),
  ARRAY['Millet flour', 'Water', 'Beef', 'Corn', 'Sorghum'],
  'Bring water to a boil and gradually whisk in millet flour, stirring continuously until it forms a smooth, firm ball. Serve with beef, corn or sorghum.',
  45, 'Staple', '/images/recipes/boule-de-mil.jpg',
  'Also eaten across the Adamawa highlands, this millet ball is shared with the North and Far North.'),

('Koko', (SELECT id FROM regions WHERE name='East'),
  ARRAY['Leafy greens', 'Ground peanut paste', 'Bushmeat', 'Salt', 'Condiments'],
  'Cook the leaves down until tender, then stir in the ground peanut paste and simmer with bushmeat until the sauce thickens. Serve with cassava couscous.',
  90, 'Main dish', '/images/recipes/koko.jpg',
  'A signature dish of the East region combining leafy greens with peanut paste, traditionally served with cassava couscous and bushmeat.'),

('Nnam Owondo', (SELECT id FROM regions WHERE name='South'),
  ARRAY['Peanut paste', 'Crayfish', 'Smoked fish', 'Salt', 'Banana leaves'],
  'Mix the peanut paste with crayfish, smoked fish and salt into a thick batter. Wrap in banana leaves and cook slowly over low heat (etouffee-style) until firm and set.',
  75, 'Main dish', '/images/recipes/nnam-owondo.jpg',
  'Also known as Nkono Onde in the Bassa language, this peanut paste cake steamed in banana leaves is one of the most iconic dishes of the South region.')

ON CONFLICT DO NOTHING;