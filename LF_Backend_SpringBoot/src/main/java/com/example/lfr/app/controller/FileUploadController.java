package com.example.lfr.app.controller;

import com.example.lfr.app.dto.ApiResponse;
import com.example.lfr.app.service.FileStorageService;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/files")
public class FileUploadController {

    private final FileStorageService fileStorageService;

    // Explicit constructor to ensure Spring can instantiate this controller
    // even if Lombok annotation processing is not enabled in the build environment.
    public FileUploadController(FileStorageService fileStorageService) {
        this.fileStorageService = fileStorageService;
    }

    @PostMapping("/upload")
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadFile(@RequestParam("file") MultipartFile file) {
        return uploadFileInternal(file, "");
    }

    @PostMapping("/upload/experience")
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadExperienceFile(@RequestParam("file") MultipartFile file) {
        return uploadFileInternal(file, "experience");
    }

    private ResponseEntity<ApiResponse<Map<String, String>>> uploadFileInternal(MultipartFile file, String subDir) {
        String fileName = fileStorageService.storeFile(file, subDir);

        String fileDownloadUri = ServletUriComponentsBuilder.fromCurrentContextPath()
                .path("/api/files/download/")
                .path(fileName)
                .toUriString();

        Map<String, String> response = new HashMap<>();
        response.put("imageUrl", fileDownloadUri);

        return new ResponseEntity<>(ApiResponse.success(response, "File uploaded successfully"), HttpStatus.OK);
    }

    // Endpoint to serve the file
    @GetMapping("/download/{fileName:.+}")
    public ResponseEntity<Resource> downloadFile(@PathVariable String fileName) {
        // Load file as Resource
        Resource resource = fileStorageService.loadFileAsResource(fileName);

        // Try to determine file's content type
        String contentType = "application/octet-stream";
        try {
            contentType = resource.getURL().openConnection().getContentType();
        } catch (IOException ex) {
            // Fallback
        }

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + resource.getFilename() + "\"")
                .body(resource);
    }
}
