package com.veloura.entity;

import jakarta.persistence.*;
import java.io.Serializable;
import java.util.Objects;
import java.util.UUID;

@Entity
@Table(name = "collection_products")
@IdClass(CollectionProduct.CollectionProductId.class)
public class CollectionProduct {

    @Id
    @Column(name = "collection_id")
    private Integer collectionId;

    @Id
    @Column(name = "product_id")
    private UUID productId;

    @Column(name = "display_order")
    private Integer displayOrder = 0;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "collection_id", insertable = false, updatable = false)
    private Collection collection;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", insertable = false, updatable = false)
    private Product product;

    public CollectionProduct() {}

    public Integer getCollectionId() { return collectionId; }
    public void setCollectionId(Integer collectionId) { this.collectionId = collectionId; }

    public UUID getProductId() { return productId; }
    public void setProductId(UUID productId) { this.productId = productId; }

    public Integer getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(Integer displayOrder) { this.displayOrder = displayOrder; }

    public Collection getCollection() { return collection; }
    public void setCollection(Collection collection) { this.collection = collection; }

    public Product getProduct() { return product; }
    public void setProduct(Product product) { this.product = product; }

    public static class CollectionProductId implements Serializable {
        private Integer collectionId;
        private UUID productId;
        
        public CollectionProductId() {}

        public Integer getCollectionId() { return collectionId; }
        public void setCollectionId(Integer collectionId) { this.collectionId = collectionId; }

        public UUID getProductId() { return productId; }
        public void setProductId(UUID productId) { this.productId = productId; }

        @Override
        public boolean equals(Object o) {
            if (this == o) return true;
            if (o == null || getClass() != o.getClass()) return false;
            CollectionProductId that = (CollectionProductId) o;
            return Objects.equals(collectionId, that.collectionId) &&
                   Objects.equals(productId, that.productId);
        }

        @Override
        public int hashCode() {
            return Objects.hash(collectionId, productId);
        }
    }
}
