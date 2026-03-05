import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    category : Text;
    featured : Bool;
  };

  module Product {
    public func compareById(product1 : Product, product2 : Product) : Order.Order {
      Nat.compare(product1.id, product2.id);
    };
  };

  let products = Map.empty<Nat, Product>();
  var productIdCounter = 0;

  type ContactInquiry = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
  };

  let contactInquiries = List.empty<ContactInquiry>();

  let categories : [Text] = ["Beds", "Sofa", "Almira", "Mandir"];

  public query ({ caller }) func getCategories() : async [Text] {
    categories;
  };

  public shared ({ caller }) func addProduct(name : Text, description : Text, price : Nat, category : Text, featured : Bool) : async () {
    if (categories.find(func(cat) { cat == category }) == null) {
      Runtime.trap("Invalid category");
    };
    let product : Product = {
      id = productIdCounter;
      name;
      description;
      price;
      category;
      featured;
    };
    products.add(productIdCounter, product);
    productIdCounter += 1;
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    if (categories.find(func(cat) { cat == category }) == null) {
      Runtime.trap("Invalid category");
    };
    let filteredProducts = products.values().toArray().filter(
      func(product) { product.category == category }
    );
    filteredProducts.sort(Product.compareById);
  };

  public query ({ caller }) func getFeaturedProducts() : async [Product] {
    let featuredProducts = products.values().toArray().filter(
      func(product) { product.featured }
    );
    featuredProducts.sort(Product.compareById);
  };

  public shared ({ caller }) func submitContactInquiry(name : Text, email : Text, phone : Text, message : Text) : async () {
    let inquiry : ContactInquiry = {
      name;
      email;
      phone;
      message;
    };
    contactInquiries.add(inquiry);
  };

  public query ({ caller }) func getContactInquiries() : async [ContactInquiry] {
    contactInquiries.toArray();
  };

  public query ({ caller }) func isFeatured(category : Text) : async Bool {
    switch (categories.find(func(cat) { cat == category })) {
      case (null) { Runtime.trap("Category not found") };
      case (?_) { true };
    };
  };
};
