package com.shopnest.backend;

import com.shopnest.backend.model.Product;
import com.shopnest.backend.model.User;
import com.shopnest.backend.repository.ProductRepository;
import com.shopnest.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setName("Admin");
            admin.setEmail("admin@shopnest.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole("ROLE_ADMIN");
            userRepository.save(admin);

            User user = new User();
            user.setName("Test User");
            user.setEmail("user@shopnest.com");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setRole("ROLE_USER");
            userRepository.save(user);
        } else {
            userRepository.findAll().forEach(existing -> {
                String password = existing.getPassword();
                if (password != null && !password.startsWith("$2")) {
                    existing.setPassword(passwordEncoder.encode(password));
                    userRepository.save(existing);
                }
            });
        }

        addProduct("Nike Air Max", "Premium running shoes", "Comfortable, Durable", 120.0, 4.5, "Shoes", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=60");
        addProduct("Sony WH-1000XM4", "Noise cancelling headphones", "Wireless, 30h battery", 348.0, 4.8, "Headphones", "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=800&q=60");
<<<<<<< HEAD
        addProduct("iPhone 14 Pro", "Latest smartphone from Apple", "Dynamic Island, A16 Bionic", 999.0, 4.9, "Phones", "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=60");
        addProduct("Leather Backpack", "Stylish and durable daily use bag", "Genuine Leather, Laptop compartment", 89.0, 4.4, "Bags", "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=60");
        addProduct("MacBook Pro M2", "Powerful laptop for professionals", "M2 Chip, 16GB RAM, 512GB SSD", 1299.0, 4.9, "Laptops", "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=60");
        addProduct("Canon EOS R10", "Compact mirrorless camera", "24.2MP, 4K video", 979.0, 4.5, "Cameras", "https://images.unsplash.com/photo-1519183071298-a2962e48c8e0?auto=format&fit=crop&w=800&q=60");
        addProduct("Anker 737 Power Bank", "High-capacity fast charging", "24,000mAh, 140W USB-C", 149.0, 4.7, "Accessories", "https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=800&q=60");
        addProduct("KitchenAid Stand Mixer", "Iconic baking companion", "10-speed, 5-quart bowl", 379.0, 4.8, "Kitchen", "https://images.unsplash.com/photo-1514986888952-8cd320577b68?auto=format&fit=crop&w=800&q=60");
        addProduct("Adidas Ultraboost", "Comfort-first running shoes", "Primeknit upper, Boost midsole", 180.0, 4.5, "Shoes", "https://images.unsplash.com/photo-1528701800489-20be3c46b343?auto=format&fit=crop&w=800&q=60");
        addProduct("IKEA Markus Chair", "Ergonomic office chair", "High back, adjustable tilt", 229.0, 4.4, "Furniture", "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=800&q=60");
=======
        addProduct("Apple Watch Series 8", "Smart watch with health tracking", "Water resistant, ECG", 399.0, 4.7, "Watches", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=60");
        addProduct("iPhone 14 Pro", "Latest smartphone from Apple", "Dynamic Island, A16 Bionic", 999.0, 4.9, "Phones", "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=60");
        addProduct("Leather Backpack", "Stylish and durable daily use bag", "Genuine Leather, Laptop compartment", 89.0, 4.4, "Bags", "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=60");
        addProduct("MacBook Pro M2", "Powerful laptop for professionals", "M2 Chip, 16GB RAM, 512GB SSD", 1299.0, 4.9, "Laptops", "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=60");
        addProduct("Samsung Galaxy S24", "Flagship Android smartphone", "Snapdragon 8 Gen 3, 120Hz display", 899.0, 4.6, "Phones", "https://images.unsplash.com/photo-1510552776732-01acc9a4c36c?auto=format&fit=crop&w=800&q=60");
        addProduct("Canon EOS R10", "Compact mirrorless camera", "24.2MP, 4K video", 979.0, 4.5, "Cameras", "https://images.unsplash.com/photo-1519183071298-a2962e48c8e0?auto=format&fit=crop&w=800&q=60");
        addProduct("Anker 737 Power Bank", "High-capacity fast charging", "24,000mAh, 140W USB-C", 149.0, 4.7, "Accessories", "https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=800&q=60");
        addProduct("Dyson V15 Detect", "Cordless vacuum cleaner", "Laser dust detection, 60 min runtime", 699.0, 4.6, "Home", "https://images.unsplash.com/photo-1581574200721-3a42bd04bf0b?auto=format&fit=crop&w=800&q=60");
        addProduct("KitchenAid Stand Mixer", "Iconic baking companion", "10-speed, 5-quart bowl", 379.0, 4.8, "Kitchen", "https://images.unsplash.com/photo-1514986888952-8cd320577b68?auto=format&fit=crop&w=800&q=60");
        addProduct("Adidas Ultraboost", "Comfort-first running shoes", "Primeknit upper, Boost midsole", 180.0, 4.5, "Shoes", "https://images.unsplash.com/photo-1528701800489-20be3c46b343?auto=format&fit=crop&w=800&q=60");
        addProduct("Bose SoundLink Flex", "Portable Bluetooth speaker", "Waterproof, 12h battery", 149.0, 4.6, "Audio", "https://images.unsplash.com/photo-1512446733611-9099a758e73e?auto=format&fit=crop&w=800&q=60");
        addProduct("IKEA Markus Chair", "Ergonomic office chair", "High back, adjustable tilt", 229.0, 4.4, "Furniture", "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=800&q=60");
        addProduct("Instant Pot Duo", "7-in-1 pressure cooker", "Slow cook, steam, rice, saute", 119.0, 4.7, "Kitchen", "https://images.unsplash.com/photo-1604908554161-19a3dbe81459?auto=format&fit=crop&w=800&q=60");
        addProduct("Kindle Paperwhite", "Glare-free e-reader", "Waterproof, 8 GB", 139.0, 4.8, "Electronics", "https://images.unsplash.com/photo-1455885666463-1e45f5f35d35?auto=format&fit=crop&w=800&q=60");
>>>>>>> 8361aa897da1e7224b242dab7657a02081d05873
        addProduct("Logitech MX Master 3S", "Ergonomic wireless mouse", "MagSpeed scroll, USB-C", 99.0, 4.7, "Accessories", "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=60");
        addProduct("Samsung 55 Inch 4K TV", "Ultra HD smart television", "HDR, Voice control", 699.0, 4.6, "Electronics", "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=60");
        addProduct("Fitbit Charge 6", "Advanced fitness tracker", "Heart rate, GPS", 179.0, 4.4, "Wearables", "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=800&q=60");
        addProduct("Herschel Little America", "Classic backpack", "Padded sleeve, 25L", 109.0, 4.5, "Bags", "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=60");
        addProduct("Philips Air Fryer XL", "Healthy air fryer", "Rapid Air tech, 6.2L", 189.0, 4.6, "Kitchen", "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?auto=format&fit=crop&w=800&q=60");
        addProduct("Google Nest Hub", "Smart display for home", "Voice assistant, home control", 99.0, 4.3, "Home", "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=800&q=60");
        addProduct("Dell Ultrasharp 27", "Professional monitor", "27-inch QHD, USB-C", 499.0, 4.7, "Monitors", "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=60");
<<<<<<< HEAD
        addProduct("Seiko 5 Sports", "Automatic wristwatch", "Stainless steel, 100m", 229.0, 4.5, "Watches", "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=800&q=60");
=======
        addProduct("Seiko 5 Sports", "Automatic wristwatch", "Stainless steel, 100m", 229.0, 4.5, "Watches", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=60");
>>>>>>> 8361aa897da1e7224b242dab7657a02081d05873
        addProduct("JBL Tune 770NC", "Wireless noise-cancel headphones", "Bluetooth 5.3, 70h", 129.0, 4.4, "Audio", "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=800&q=60");
        addProduct("Crocs Classic Clog", "Lightweight everyday clogs", "Water-friendly, easy clean", 49.0, 4.2, "Shoes", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=60");
    }

    private void addProduct(String name, String desc, String features, double price, double rating, String category, String image) {
        if (productRepository.existsByNameIgnoreCase(name)) {
            return;
        }
        Product p = new Product();
        p.setName(name);
        p.setDescription(desc);
        p.setFeatures(features);
        p.setPrice(price);
        p.setRating(rating);
        p.setCategory(category);
        p.setImageUrl(image);
        productRepository.save(p);
    }
}
