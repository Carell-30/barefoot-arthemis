import { getAllOrders, updateOrderStatus } from '@/services/orderService';
import { addProduct, deleteProduct, getProducts, updateProduct } from '@/services/productService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  emoji?: string;
  stock: number;
}

interface Order {
  id: string;
  userId: string;
  items: any[];
  total: number;
  status: string;
  deliveryAddress: string;
  phone: string;
  createdAt: string;
}

export default function AdminScreen() {
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Form states
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Foods');
  const [emoji, setEmoji] = useState('🐾');
  const [stock, setStock] = useState('');

  useEffect(() => {
    checkAdminAuth();
  }, []);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const checkAdminAuth = async () => {
    const isLoggedIn = await AsyncStorage.getItem('adminLoggedIn');
    if (isLoggedIn !== 'true') {
      router.replace('/admin-login');
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('adminLoggedIn');
            router.replace('/admin-login');
          },
        },
      ]
    );
  };

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'products') {
        console.log('Loading products...');
        const data = await getProducts();
        console.log('Products loaded:', data);
        setProducts(data as Product[]);
      } else {
        console.log('Loading orders...');
        const data = await getAllOrders();
        console.log('Orders loaded:', data);
        setOrders(data as Order[]);
      }
    } catch (error) {
      console.error('Error loading data:', error);
      Alert.alert('Error', 'Failed to load data. Please check your connection.');
    }
    setLoading(false);
  };

  const openAddModal = (selectedCategory?: string) => {
    setEditingProduct(null);
    setName('');
    setDescription('');
    setPrice('');
    setStock('');
    setCategory(selectedCategory || 'Foods');
    setEmoji('🐾');
    setModalVisible(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setDescription(product.description);
    setPrice(product.price.toString());
    setCategory(product.category);
    setEmoji(product.emoji || '🐾');
    setStock(product.stock?.toString() || '0');
    setModalVisible(true);
  };

  const handleSaveProduct = async () => {
    if (!name.trim() || !description.trim() || !price.trim() || !stock.trim()) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const priceValue = parseFloat(price);
    if (isNaN(priceValue) || priceValue <= 0) {
      Alert.alert('Error', 'Please enter a valid price');
      return;
    }

    const stockValue = parseInt(stock);
    if (isNaN(stockValue) || stockValue < 0) {
      Alert.alert('Error', 'Please enter a valid stock quantity');
      return;
    }

    const productData = {
      name: name.trim(),
      description: description.trim(),
      price: priceValue,
      category,
      emoji,
      stock: stockValue,
    };

    console.log('Saving product:', productData);
    setSaving(true);

    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, productData);
        console.log('Product updated successfully');
        Alert.alert('Success', 'Product updated successfully');
      } else {
        const productId = await addProduct(productData);
        console.log('Product added successfully with ID:', productId);
        Alert.alert('Success', `Product "${name}" added successfully!`);
      }
      setModalVisible(false);
      setSaving(false);
      await loadData(); // Reload to show the new product
    } catch (error) {
      setSaving(false);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error('Save product error:', error);
      Alert.alert('Error', 'Failed to save product: ' + errorMessage);
    }
  };

  const handleDeleteProduct = (product: Product) => {
    Alert.alert(
      'Delete Product',
      `Are you sure you want to delete "${product.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteProduct(product.id);
              Alert.alert('Success', 'Product deleted');
              loadData();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete product');
            }
          },
        },
      ]
    );
  };

  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      await updateOrderStatus(orderId, status);
      Alert.alert('Success', `Order status updated to ${status}`);
      loadData();
    } catch (error) {
      Alert.alert('Error', 'Failed to update order status');
    }
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.itemEmoji}>{item.emoji || '🐾'}</Text>
        <View style={styles.cardInfo}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemDescription}>{item.description}</Text>
          <Text style={styles.itemCategory}>{item.category}</Text>
          <Text style={styles.itemStock}>Stock: {item.stock || 0} units</Text>
        </View>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
      </View>
      <View style={styles.cardActions}>
        <TouchableOpacity
          style={[styles.actionButton, styles.editButton]}
          onPress={() => openEditModal(item)}>
          <Text style={styles.actionButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => handleDeleteProduct(item)}>
          <Text style={styles.actionButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderOrder = ({ item }: { item: Order }) => (
    <View style={styles.card}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Order #{item.id.slice(0, 8)}</Text>
        <View style={[
          styles.statusBadge,
          item.status === 'pending' && styles.status_pending,
          item.status === 'processing' && styles.status_processing,
          item.status === 'completed' && styles.status_completed,
          item.status === 'cancelled' && styles.status_cancelled,
        ]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      <Text style={styles.orderDetail}>Items: {item.items?.length || 0}</Text>
      <Text style={styles.orderDetail}>Total: ${item.total?.toFixed(2)}</Text>
      <Text style={styles.orderDetail}>Address: {item.deliveryAddress}</Text>
      <Text style={styles.orderDetail}>Phone: {item.phone}</Text>
      <Text style={styles.orderDate}>
        {new Date(item.createdAt).toLocaleDateString()}
      </Text>
      <View style={styles.statusActions}>
        <TouchableOpacity
          style={[styles.statusButton, styles.pendingButton]}
          onPress={() => handleUpdateOrderStatus(item.id, 'pending')}>
          <Text style={styles.statusButtonText}>Pending</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.statusButton, styles.processingButton]}
          onPress={() => handleUpdateOrderStatus(item.id, 'processing')}>
          <Text style={styles.statusButtonText}>Processing</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.statusButton, styles.completedButton]}
          onPress={() => handleUpdateOrderStatus(item.id, 'completed')}>
          <Text style={styles.statusButtonText}>Completed</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Admin Panel</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutIcon}>🚪</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'products' && styles.activeTab]}
          onPress={() => setActiveTab('products')}>
          <Text style={[styles.tabText, activeTab === 'products' && styles.activeTabText]}>
            Products
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'orders' && styles.activeTab]}
          onPress={() => setActiveTab('orders')}>
          <Text style={[styles.tabText, activeTab === 'orders' && styles.activeTabText]}>
            Orders
          </Text>
        </TouchableOpacity>
      </View>

      {/* Add Product Buttons by Category */}
      {activeTab === 'products' && (
        <View style={styles.categoryAddButtons}>
          <TouchableOpacity 
            style={[styles.categoryAddButton, { backgroundColor: '#B8E986' }]} 
            onPress={() => openAddModal('Foods')}>
            <Text style={styles.categoryAddIcon}>🦴</Text>
            <Text style={styles.categoryAddText}>Add Food</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.categoryAddButton, { backgroundColor: '#FFE66D' }]} 
            onPress={() => openAddModal('Toys')}>
            <Text style={styles.categoryAddIcon}>🧸</Text>
            <Text style={styles.categoryAddText}>Add Toy</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.categoryAddButton, { backgroundColor: '#C4C4C4' }]} 
            onPress={() => openAddModal('Accessories')}>
            <Text style={styles.categoryAddIcon}>🎾</Text>
            <Text style={styles.categoryAddText}>Add Accessory</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.categoryAddButton, { backgroundColor: '#A8E6CF' }]} 
            onPress={() => openAddModal('Clothes')}>
            <Text style={styles.categoryAddIcon}>👕</Text>
            <Text style={styles.categoryAddText}>Add Clothes</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Content */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF8C42" />
        </View>
      ) : activeTab === 'products' ? (
        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <FlatList
          data={orders}
          renderItem={renderOrder}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Product Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editingProduct ? 'Edit Product' : 'Add Product'}
            </Text>
            
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.label}>Product Name</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Enter product name"
              />

              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={description}
                onChangeText={setDescription}
                placeholder="Enter description"
                multiline
                numberOfLines={3}
              />

              <Text style={styles.label}>Price</Text>
              <TextInput
                style={styles.input}
                value={price}
                onChangeText={setPrice}
                placeholder="0.00"
                keyboardType="decimal-pad"
              />

              <Text style={styles.label}>Stock Quantity</Text>
              <TextInput
                style={styles.input}
                value={stock}
                onChangeText={setStock}
                placeholder="0"
                keyboardType="number-pad"
              />

              <Text style={styles.label}>Category</Text>
              <View style={styles.categoryButtons}>
                {['Foods', 'Toys', 'Accessories', 'Clothes'].map(cat => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.categoryButton,
                      category === cat && styles.categoryButtonActive,
                    ]}
                    onPress={() => setCategory(cat)}>
                    <Text
                      style={[
                        styles.categoryButtonText,
                        category === cat && styles.categoryButtonTextActive,
                      ]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.label}>Emoji</Text>
              <TextInput
                style={styles.input}
                value={emoji}
                onChangeText={setEmoji}
                placeholder="🐾"
              />
            </ScrollView>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
                disabled={saving}>
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton, saving && styles.saveButtonDisabled]}
                onPress={handleSaveProduct}
                disabled={saving}>
                {saving ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={styles.modalButtonText}>Save</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FF8C42',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 28,
    color: '#FFF',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  logoutButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutIcon: {
    fontSize: 24,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#FF8C42',
  },
  tabText: {
    fontSize: 16,
    color: '#999',
  },
  activeTabText: {
    color: '#FF8C42',
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#FF8C42',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  categoryAddButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    paddingVertical: 10,
    gap: 10,
  },
  categoryAddButton: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#FF8C42',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryAddIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  categoryAddText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    padding: 15,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemEmoji: {
    fontSize: 40,
    marginRight: 15,
  },
  cardInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  itemDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  itemCategory: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  itemStock: {
    fontSize: 12,
    color: '#4CAF50',
    marginTop: 2,
    fontWeight: '600',
  },
  itemPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  cardActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#4A90E2',
  },
  deleteButton: {
    backgroundColor: '#FF6B6B',
  },
  actionButtonText: {
    color: '#FFF',
    fontWeight: '600',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  status_pending: {
    backgroundColor: '#FFA500',
  },
  status_processing: {
    backgroundColor: '#4A90E2',
  },
  status_completed: {
    backgroundColor: '#4CAF50',
  },
  status_cancelled: {
    backgroundColor: '#999',
  },
  statusText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  orderDetail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
    marginBottom: 10,
  },
  statusActions: {
    flexDirection: 'row',
    gap: 8,
  },
  statusButton: {
    flex: 1,
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  pendingButton: {
    backgroundColor: '#FFA500',
  },
  processingButton: {
    backgroundColor: '#4A90E2',
  },
  completedButton: {
    backgroundColor: '#4CAF50',
  },
  statusButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  categoryButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FF8C42',
  },
  categoryButtonActive: {
    backgroundColor: '#FF8C42',
  },
  categoryButtonText: {
    color: '#FF8C42',
    fontSize: 14,
  },
  categoryButtonTextActive: {
    color: '#FFF',
    fontWeight: '600',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#999',
  },
  saveButton: {
    backgroundColor: '#FF8C42',
  },
  saveButtonDisabled: {
    backgroundColor: '#CCC',
    opacity: 0.7,
  },
  modalButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
