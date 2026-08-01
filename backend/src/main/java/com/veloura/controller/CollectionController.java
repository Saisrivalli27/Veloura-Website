package com.veloura.controller;

import com.veloura.entity.Collection;
import com.veloura.repository.CollectionRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/collections")
public class CollectionController {

    private final CollectionRepository collectionRepository;

    public CollectionController(CollectionRepository collectionRepository) {
        this.collectionRepository = collectionRepository;
    }

    @GetMapping
    public ResponseEntity<List<Collection>> getAllCollections() {
        return ResponseEntity.ok(collectionRepository.findAll());
    }

    @GetMapping("/{slug}")
    public ResponseEntity<Collection> getCollectionBySlug(@PathVariable String slug) {
        Optional<Collection> collection = collectionRepository.findBySlug(slug);
        return collection.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
