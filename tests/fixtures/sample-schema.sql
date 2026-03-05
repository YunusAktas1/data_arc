CREATE TABLE public.customer (
  customer_id BIGINT PRIMARY KEY,
  full_name VARCHAR(200) NOT NULL,
  email VARCHAR(200)
);

CREATE TABLE public.orders (
  order_id BIGINT PRIMARY KEY,
  customer_id BIGINT NOT NULL,
  order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES public.customer(customer_id)
);
