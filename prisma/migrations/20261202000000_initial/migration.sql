CREATE TABLE "Product" ("id" TEXT NOT NULL, "sku" TEXT NOT NULL, "slug" TEXT NOT NULL, "name" TEXT NOT NULL, "description" TEXT NOT NULL, "image" TEXT NOT NULL, "pricePaise" INTEGER NOT NULL, "stockQuantity" INTEGER NOT NULL, "active" BOOLEAN NOT NULL DEFAULT true, CONSTRAINT "Product_pkey" PRIMARY KEY ("id"), CONSTRAINT "product_values" CHECK ("pricePaise" >= 0 AND "stockQuantity" >= 0));
CREATE UNIQUE INDEX "Product_sku_key" ON "Product"("sku");
CREATE UNIQUE INDEX "Product_slug_key" ON "Product"("slug");
CREATE TABLE "ShippingConfiguration" ("id" TEXT NOT NULL, "pinCode" VARCHAR(6) NOT NULL, "feePaise" INTEGER NOT NULL, CONSTRAINT "ShippingConfiguration_pkey" PRIMARY KEY ("id"), CONSTRAINT "shipping_values" CHECK ("pinCode" ~ '^[0-9]{6}$' AND "feePaise" >= 0));
CREATE UNIQUE INDEX "ShippingConfiguration_pinCode_key" ON "ShippingConfiguration"("pinCode");
