
const TotalProducts = (items) => {
  const products = items.items || [];
  console.log("items inside totalProducts", products)
  const total = products.reduce((sum, product) => sum + product.price, 0);
  console.log("total price", total)
  return (
    <div>
      <p>Total Products: {products.length}</p>
      <p>Total Price: ${total}</p>
    </div>
  )
}

export default TotalProducts

