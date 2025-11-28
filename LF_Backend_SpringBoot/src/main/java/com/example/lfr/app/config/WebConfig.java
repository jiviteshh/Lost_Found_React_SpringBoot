package com.example.lfr.app.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("http://localhost:5173")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
    
    // Optional: Serve uploads directly if not using the Controller endpoint, 
    // but the controller approach in FileUploadController is safer and matches the controller structure.
    // However, if we wanted to serve static files from disk:
    // @Override
    // public void addResourceHandlers(ResourceHandlerRegistry registry) {
    //    registry.addResourceHandler("/uploads/**")
    //            .addResourceLocations("file:uploads/");
    // }
}
