# Toolshop API Analysis

## Environment

Base URL: https://api.practicesoftwaretesting.com
Swagger URL: https://api.practicesoftwaretesting.com/api/documentation
API Version: 5.0.0


## USER

  ## GET /users

    ### 1. Endpoint
    Module: User
    Endpoint: /users
    Method: GET
    Description: Lấy danh sách người dùng trong hệ thống
    Base URL: https://api.practicesoftwaretesting.com
    Authentication: Bearer Token
    Authorization: Admin
    Request Body: Không có

    ### 2. Parameters
    Parameter: page
    Location: Query
    Data Type: Integer
    Giá trị thử nghiệm: 1
    Description: Số trang cần lấy dữ liệu

    Request Headers:
    Accept: application/json
    Authorization: Bearer <admin_access_token>

    ### 3. Response
    current_page (Integer): Trang hiện tại
    data (Array): Danh sách người dùng
    from (Integer): Vị trí bản ghi đầu tiên
    to (Integer): Vị trí bản ghi cuối cùng
    per_page (Integer): Số bản ghi tối đa mỗi trang
    last_page (Integer): Tổng số trang
    total (Integer): Tổng số người dùng

    ### 4. Response Headers
    cache-control: no-cache, private
    content-length: 1139
    content-type: application/json
		
  ## POST /users/register

    # 1. Endpoint
    Module: User
    Endpoint: /users/register
    Method: POST
    Description: Đăng ký người dùng mới trong hệ thống
    Base URL: https://api.practicesoftwaretesting.com
    Request URL: https://api.practicesoftwaretesting.com/users/register
    Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    Request Body: Có (Required)
    Content-Type: application/json

    # 2. Parameters
    Không có Parameters.

    # 3. Request Body

    Content-Type: application/json
    Schema: User request object

    Các trường dữ liệu:

    - first_name: String – Tên người dùng
    - last_name: String – Họ người dùng
    - address: Object – Thông tin địa chỉ
      - street: String – Tên đường
      - house_number: String – Số nhà
      - city: String – Thành phố
      - state: String – Bang/Tỉnh
      - country: String – Quốc gia
      - postal_code: String – Mã bưu chính
    - phone: String – Số điện thoại
    - dob: String – Ngày sinh (định dạng YYYY-MM-DD)
    - password: String – Mật khẩu
    - email: String – Địa chỉ email

    # 4. Response

    Response Code: 201 – Created

    Response Body:

    - first_name: String – Tên người dùng
    - last_name: String – Họ người dùng
    - phone: String – Số điện thoại
    - dob: String – Ngày sinh
    - email: String – Địa chỉ email
    - id: String – Mã định danh người dùng được tạo
    - created_at: String – Thời gian tạo tài khoản
    - address: Object – Thông tin địa chỉ
      - street: String – Tên đường
      - house_number: String – Số nhà
      - city: String – Thành phố
      - state: String – Bang/Tỉnh
      - country: String – Quốc gia
      - postal_code: String – Mã bưu chính

    # 5. Response Headers

    - cache-control: no-cache, private
    - content-type: application/json

  ## POST /users/login

    # 1. Endpoint
    Module: User
    Endpoint: /users/login
    Method: POST
    Description: Đăng nhập người dùng
    Base URL: https://api.practicesoftwaretesting.com
    Request URL: https://api.practicesoftwaretesting.com/users/login
    Authentication: Không yêu cầu Bearer Token
    Request Body: Có
    Content-Type: application/json

    # 2. Parameters
    Không có Parameters.

    # 3. Request Body

    Content-Type: application/json

    - email: String – Địa chỉ email đăng nhập
    - password: String – Mật khẩu đăng nhập

    # 4. Response

    Response Code: 200 – OK

    Response Body:

    - access_token: String – Token xác thực được cấp sau khi đăng nhập thành công
    - token_type: String – Loại token xác thực (bearer)
    - expires_in: Integer – Thời gian hiệu lực của token (300 giây)

    # 5. Response Headers

    - cache-control: no-cache, private
    - content-length: 383
    - content-type: application/json

  ## GET /users/me

    # 1. Endpoint
    Module: User
    Endpoint: /users/me
    Method: GET
    Description: Lấy thông tin của người dùng hiện đang đăng nhập
    Base URL: https://api.practicesoftwaretesting.com
    Request URL: https://api.practicesoftwaretesting.com/users/me
    Authentication: Bearer Token
    Authorization: Người dùng đã đăng nhập
    Request Body: Không có

    # 2. Parameters
    Không có Parameters.

    Headers:
    - Accept: application/json
    - Authorization: Bearer <access_token>

    # 3. Response

    Response Code: 200 – OK

    Response Body:

    - id: String – Mã định danh người dùng
    - provider: String / Null – Nhà cung cấp xác thực
    - first_name: String – Tên người dùng
    - last_name: String – Họ người dùng
    - phone: String / Null – Số điện thoại
    - dob: String – Ngày sinh
    - email: String – Địa chỉ email
    - totp_enabled: Boolean – Trạng thái xác thực hai yếu tố TOTP
    - created_at: String – Thời gian tạo tài khoản
    - address: Object – Thông tin địa chỉ
      - street: String – Tên đường
      - house_number: String / Null – Số nhà
      - city: String – Thành phố
      - state: String / Null – Bang/Tỉnh
      - country: String – Quốc gia
      - postal_code: String / Null – Mã bưu chính

    # 4. Response Headers

    - cache-control: no-cache, private
    - content-length: 265
    - content-type: application/json

  ## GET /users/{userId}

    # 1. Endpoint
    Module: User
    Endpoint: /users/{userId}
    Method: GET
    Description: Lấy thông tin chi tiết của một người dùng cụ thể
    Base URL: https://api.practicesoftwaretesting.com
    Request URL: https://api.practicesoftwaretesting.com/users/{userId}
    Authentication: Bearer Token
    Authorization: Admin (theo tài khoản được sử dụng để thử nghiệm)
    Request Body: Không có

    # 2. Parameters

    Parameter: userId
    Location: Path
    Data Type: String
    Required: Yes
    Description: Mã định danh của người dùng cần truy xuất

    Headers:
    - Accept: application/json
    - Authorization: Bearer <access_token>

    # 3. Response

    Response Code: 200 – OK

    Response Body:

    - id: String – Mã định danh người dùng
    - provider: String / Null – Nhà cung cấp xác thực
    - first_name: String – Tên người dùng
    - last_name: String – Họ người dùng
    - phone: String / Null – Số điện thoại
    - dob: String – Ngày sinh
    - email: String – Địa chỉ email
    - totp_enabled: Boolean – Trạng thái xác thực hai yếu tố TOTP
    - created_at: String – Thời gian tạo tài khoản
    - address: Object – Thông tin địa chỉ
      - street: String – Tên đường
      - house_number: String / Null – Số nhà
      - city: String – Thành phố
      - state: String / Null – Bang/Tỉnh
      - country: String – Quốc gia
      - postal_code: String / Null – Mã bưu chính
    - enabled: Boolean – Trạng thái kích hoạt tài khoản
    - role: String – Vai trò người dùng
    - failed_login_attempts: Integer – Số lần đăng nhập thất bại

    # 4. Response Headers

    - cache-control: no-cache, private
    - content-length: 303
    - content-type: application/json

  ## PUT /users/{userId}

    # 1. Endpoint
    Module: User
    Endpoint: /users/{userId}
    Method: PUT
    Description: Cập nhật thông tin của một người dùng cụ thể
    Base URL: https://api.practicesoftwaretesting.com
    Authentication: Bearer Token
    Request Body: Có
    Content-Type: application/json

    # 2. Parameters

    Parameter: userId
    Location: Path
    Data Type: String
    Required: Yes
    Description: ID của người dùng cần cập nhật

    Headers:
    - Accept: application/json
    - Authorization: Bearer <access_token>
    - Content-Type: application/json

    # 3. Request Body

    Content-Type: application/json

    - first_name: String – Tên người dùng
    - last_name: String – Họ người dùng
    - address: Object – Thông tin địa chỉ
      - street: String – Tên đường
      - house_number: String – Số nhà
      - city: String – Thành phố
      - state: String – Bang/Tỉnh
      - country: String – Quốc gia
      - postal_code: String – Mã bưu chính
    - phone: String – Số điện thoại
    - dob: String – Ngày sinh
    - password: String – Mật khẩu
    - email: String – Địa chỉ email

    # 4. Response

    Response Code: 200 – OK

    Response Body:
    - success: Boolean – Trạng thái cập nhật thành công

    # 5. Response Headers

    - cache-control: no-cache, private
    - content-length: 16
    - content-type: application/json

  ## DELETE /users/{userId}

    # 1. Endpoint
    Module: User
    Endpoint: /users/{userId}
    Method: DELETE
    Description: Xóa một người dùng cụ thể
    Base URL: https://api.practicesoftwaretesting.com
    Authentication: Bearer Token
    Authorization: Admin
    Request Body: Không có

    # 2. Parameters

    Parameter: userId
    Location: Path
    Data Type: String
    Required: Yes
    Description: ID của người dùng cần xóa

    Headers:
    - Accept: application/json
    - Authorization: Bearer <admin_access_token>

    # 3. Response

    Response Code: 204 – No Content

    Response Body:
    Không có nội dung trả về.

    # 4. Response Headers

    - cache-control: no-cache, private

## PRODUCTS

  ## GET /products

    # 1. Endpoint
    Module: Product
    Endpoint: /products
    Method: GET
    Description: Lấy danh sách sản phẩm trong hệ thống
    Base URL: https://api.practicesoftwaretesting.com
    Authentication: Không yêu cầu Bearer Token
    Request Body: Không có

    # 2. Parameters

    Parameter: by_brand
    Location: Query
    Data Type: String
    Description: ID thương hiệu dùng để lọc sản phẩm

    Parameter: by_category
    Location: Query
    Data Type: String
    Description: ID danh mục dùng để lọc sản phẩm

    Parameter: is_rental
    Location: Query
    Data Type: String
    Description: Lọc sản phẩm cho thuê

    Parameter: between
    Location: Query
    Data Type: String
    Description: Lọc sản phẩm theo khoảng giá
    Example: price,10,30

    Parameter: sort
    Location: Query
    Data Type: String
    Description: Sắp xếp sản phẩm theo trường dữ liệu
    Example: name,asc; name,desc; price,asc; price,desc

    Parameter: page
    Location: Query
    Data Type: Integer
    Description: Số trang cần lấy dữ liệu

    Giá trị thử nghiệm:
    - page: 1

    Headers:
    - Accept: application/json

    # 3. Response

    Response Code: 200 – OK

    Response Body:

    - current_page: Integer – Trang hiện tại
    - data: Array – Danh sách sản phẩm
      - id: String – ID sản phẩm
      - name: String – Tên sản phẩm
      - description: String – Mô tả sản phẩm
      - price: Number – Giá sản phẩm
      - is_location_offer: Boolean – Trạng thái ưu đãi tại địa điểm
      - is_rental: Boolean – Sản phẩm cho thuê hay không
      - co2_rating: String – Xếp hạng CO2
      - in_stock: Boolean – Trạng thái còn hàng
      - is_eco_friendly: Boolean – Sản phẩm thân thiện môi trường
      - product_image: Object – Thông tin hình ảnh sản phẩm
        - id: String – ID hình ảnh
        - by_name: String – Tên tác giả/nguồn
        - by_url: String – URL nguồn
        - source_name: String – Tên nguồn hình ảnh
        - source_url: String – URL nguồn hình ảnh
        - file_name: String – Tên tệp hình ảnh
        - title: String – Tiêu đề hình ảnh
      - category: Object – Thông tin danh mục
        - id: String – ID danh mục
        - name: String – Tên danh mục
        - slug: String – Đường dẫn định danh
      - brand: Object – Thông tin thương hiệu
        - id: String – ID thương hiệu
        - name: String – Tên thương hiệu
    - from: Integer – Vị trí bản ghi đầu tiên
    - to: Integer – Vị trí bản ghi cuối cùng
    - per_page: Integer – Số bản ghi tối đa mỗi trang
    - last_page: Integer – Tổng số trang
    - total: Integer – Tổng số sản phẩm

    # 4. Response Headers

    - cache-control: max-age=120, public
    - content-length: 4277
    - content-type: application/json

  ## POST /products

    # 1. Endpoint
    Module: Product
    Endpoint: /products
    Method: POST
    Description: Tạo sản phẩm mới trong hệ thống
    Base URL: https://api.practicesoftwaretesting.com
    Authentication: Bearer Token
    Request Body: Có
    Content-Type: application/json

    # 2. Parameters

    Không có Parameters.

    Headers:
    - Accept: application/json
    - Content-Type: application/json
    - Authorization: Bearer <access_token>

    # 3. Request Body

    Content-Type: application/json

    - name: String – Tên sản phẩm
    - description: String – Mô tả sản phẩm
    - price: Number – Giá sản phẩm
    - category_id: String – ID danh mục
    - brand_id: String – ID thương hiệu
    - product_image_id: String – ID hình ảnh sản phẩm
    - is_location_offer: Boolean – Trạng thái ưu đãi tại địa điểm
    - is_rental: Boolean – Trạng thái sản phẩm cho thuê
    - co2_rating: String – Xếp hạng CO2

    # 4. Response

    Response Code: 201 – Created

    Response Body:

    - id: String – ID sản phẩm vừa tạo
    - name: String – Tên sản phẩm
    - description: String – Mô tả sản phẩm
    - price: Number – Giá sản phẩm
    - is_location_offer: Boolean – Trạng thái ưu đãi tại địa điểm
    - is_rental: Boolean – Trạng thái sản phẩm cho thuê
    - co2_rating: String – Xếp hạng CO2
    - in_stock: Boolean – Trạng thái còn hàng
    - is_eco_friendly: Boolean – Sản phẩm thân thiện môi trường
    - product_image: Object – Thông tin hình ảnh sản phẩm
    - category: Object – Thông tin danh mục sản phẩm
    - brand: Object – Thông tin thương hiệu sản phẩm

    # 5. Response Headers

    - cache-control: no-cache, private
    - content-type: application/json

  ## GET /products/{productId}

    # 1. Endpoint
    Module: Product
    Endpoint: /products/{productId}
    Method: GET
    Description: Lấy thông tin chi tiết của một sản phẩm cụ thể
    Base URL: https://api.practicesoftwaretesting.com
    Authentication: Không yêu cầu Bearer Token
    Request Body: Không có

    # 2. Parameters

    Parameter: productId
    Location: Path
    Data Type: String
    Required: Yes
    Description: ID của sản phẩm cần truy xuất

    Headers:
    - Accept: application/json

    # 3. Response

    Response Code: 200 – OK

    Response Body:

    - id: String – ID sản phẩm
    - name: String – Tên sản phẩm
    - description: String – Mô tả sản phẩm
    - price: Number – Giá sản phẩm
    - is_location_offer: Boolean – Trạng thái ưu đãi tại địa điểm
    - is_rental: Boolean – Trạng thái sản phẩm cho thuê
    - co2_rating: String – Xếp hạng CO2
    - in_stock: Boolean – Trạng thái còn hàng
    - is_eco_friendly: Boolean – Sản phẩm thân thiện môi trường
    - product_image: Object – Thông tin hình ảnh sản phẩm
    - category: Object – Thông tin danh mục sản phẩm
    - brand: Object – Thông tin thương hiệu sản phẩm

    # 4. Response Headers

    - cache-control: max-age=120, public
    - content-length: 418
    - content-type: application/json

  ## GET /products/search

    # 1. Endpoint
    Module: Product
    Endpoint: /products/search
    Method: GET
    Description: Tìm kiếm sản phẩm theo từ khóa trên trường name
    Base URL: https://api.practicesoftwaretesting.com
    Authentication: Không yêu cầu Bearer Token
    Request Body: Không có

    # 2. Parameters

    Parameter: q
    Location: Query
    Data Type: String
    Required: Yes
    Description: Từ khóa tìm kiếm sản phẩm

    Parameter: page
    Location: Query
    Data Type: Integer
    Description: Số trang cần lấy dữ liệu

    Giá trị thử nghiệm:
    - q: hammer
    - page: 1

    Headers:
    - Accept: application/json

    # 3. Response

    Response Code: 200 – OK

    Response Body:

    - current_page: Integer – Trang hiện tại
    - data: Array – Danh sách sản phẩm phù hợp với từ khóa tìm kiếm
      - id: String – ID sản phẩm
      - name: String – Tên sản phẩm
      - description: String – Mô tả sản phẩm
      - price: Number – Giá sản phẩm
      - is_location_offer: Boolean – Trạng thái ưu đãi tại địa điểm
      - is_rental: Boolean – Trạng thái sản phẩm cho thuê
      - co2_rating: String – Xếp hạng CO2
      - in_stock: Boolean – Trạng thái còn hàng
      - is_eco_friendly: Boolean – Sản phẩm thân thiện môi trường
      - product_image: Object – Thông tin hình ảnh sản phẩm
      - category: Object – Thông tin danh mục sản phẩm
      - brand: Object – Thông tin thương hiệu sản phẩm
    - from: Integer – Vị trí bản ghi đầu tiên
    - to: Integer – Vị trí bản ghi cuối cùng
    - per_page: Integer – Số bản ghi tối đa mỗi trang
    - last_page: Integer – Tổng số trang
    - total: Integer – Tổng số sản phẩm tìm được

    # 4. Response Headers

    - cache-control: max-age=120, public
    - content-length: 3056
    - content-type: application/json


## CART

  ## GET /brands

    ### 1. Endpoint

    * Module: Brand
    * Endpoint: /brands
    * Method: GET
    * Description: Retrieve all brands
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/brands](https://api.practicesoftwaretesting.com/brands)
    * Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    * Request Body: Không có


    ### 2. Parameters

    Không có Parameters.

    ### 3. Request Body

    Không có Request Body.

    ### 4. Response

    Response Code: 200

    Response Body (mảng các đối tượng thương hiệu, mỗi phần tử gồm):

    * `id`: String – Mã định danh thương hiệu
    * `name`: String – Tên thương hiệu (ví dụ: "ForgeFlex Tools", "MightyCraft Hardware")
    * `slug`: String – Đường dẫn rút gọn của thương hiệu


    ### 5. Response Headers

    * `cache-control`: max-age=120,public
    * `content-length`: 136
    * `content-type`: application/json


  ## GET /brands/search

    ### 1. Endpoint

    * Module: Brand
    * Endpoint: /brands/search
    * Method: GET
    * Description: Retrieve specific brands matching the search query (tìm kiếm được thực hiện trên cột `name`)
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/brands/search?q=forge](https://api.practicesoftwaretesting.com/brands/search?q=forge)
    * Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    * Request Body: Không có


    ### 2. Parameters

    * `q` (String, query, bắt buộc): A query phrase (ví dụ trong ảnh: `forge`)


    ### 3. Request Body

    Không có Request Body.

    ### 4. Response

    Response Code: 200

    Response Body (mảng các đối tượng thương hiệu khớp với từ khóa tìm kiếm, mỗi phần tử gồm):

    * `id`: String – Mã định danh thương hiệu
    * `name`: String – Tên thương hiệu (ví dụ: "ForgeFlex Tools")
    * `slug`: String – Đường dẫn rút gọn của thương hiệu


    ### 5. Response Headers

    * `cache-control`: max-age=120,public
    * `content-length`: 97
    * `content-type`: application/json


  ## POST /carts

    ### 1. Endpoint

    * Module: Cart
    * Endpoint: /carts
    * Method: POST
    * Description: Create a new cart
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/carts](https://api.practicesoftwaretesting.com/carts)
    * Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    * Request Body: Không có (trong ảnh curl gửi `-d ''`)


    ### 2. Parameters

    Không có Parameters.

    ### 3. Request Body

    Không có Request Body.

    ### 4. Response

    Response Code: 201

    Response Body:

    * `id`: String – Mã định danh giỏ hàng được tạo (ví dụ: "01m97xhbfg8081tryrxqqrg73b")


    ### 5. Response Headers

    * `cache-control`: no-cache,private
    * `content-type`: application/json


  ## POST /carts/{id}

    ### 1. Endpoint

    * Module: Cart
    * Endpoint: /carts/{id}
    * Method: POST
    * Description: Add item to cart
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/carts/01m97xhbfg8081tryrxqqrg73b](https://www.google.com/search?q=https://api.practicesoftwaretesting.com/carts/01m97xhbfg8081tryrxqqrg73b)
    * Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    * Request Body: Có (Required)
    * Content-Type: application/json


    ### 2. Parameters

    * `id` (String, path, bắt buộc): Cart ID (ví dụ trong ảnh: `01m97xhbfg8081tryrxqqrg73b`)


    ### 3. Request Body

    Content-Type: application/json

    Payload to add item to cart:

    * `product_id`: String – Mã định danh sản phẩm (ví dụ: "01M97X793QSSGW6222RVCVAGZ0")
    * `quantity`: Number/Integer – Số lượng sản phẩm thêm vào giỏ (ví dụ: 3)


    ### 4. Response

    Response Code: 200

    Response Body:

    * `result`: String – Kết quả thao tác (ví dụ: "item added or updated")


    ### 5. Response Headers

    * `cache-control`: no-cache,private
    * `content-length`: 54
    * `content-type`: application/json


  ## GET /carts/{cartId}

    ### 1. Endpoint

    * Module: Cart
    * Endpoint: /carts/{cartId}
    * Method: GET
    * Description: Retrieve specific cart
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/carts/01m97xhbfg8081tryrxqqrg73b](https://www.google.com/search?q=https://api.practicesoftwaretesting.com/carts/01m97xhbfg8081tryrxqqrg73b)
    * Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    * Request Body: Không có


    ### 2. Parameters

    * `cartId` (String, path, bắt buộc): The cartId parameter in path (ví dụ trong ảnh: `01m97xhbfg8081tryrxqqrg73b`)


    ### 3. Request Body

    Không có Request Body.

    ### 4. Response

    Response Code: 200

    Response Body:

    * `id`: String – Mã định danh giỏ hàng
    * `additional_discount_percentage`: Number/Null – Phần trăm giảm giá thêm
    * `lat`: Number/Null – Vĩ độ
    * `lng`: Number/Null – Kinh độ
    * `cart_items`: Array of Objects – Danh sách sản phẩm trong giỏ, mỗi phần tử gồm:
    * `id`: String – Mã định danh mục trong giỏ
    * `quantity`: Number/Integer – Số lượng
    * `discount_percentage`: Number/Null – Phần trăm giảm giá
    * `cart_id`: String – Mã giỏ hàng
    * `product_id`: String – Mã sản phẩm
    * `product`: Object – Thông tin chi tiết sản phẩm gồm `id`, `name`, `description`, `price`, `is_location_offer`, `is_rental`, `co2_rating`, `in_stock`, `is_eco_friendly`


    ### 5. Response Headers

    * `cache-control`: no-cache,private
    * `content-length`: 696
    * `content-type`: application/json


  ## PUT /carts/{cartId}/product/quantity

    ### 1. Endpoint

    * Module: Cart
    * Endpoint: /carts/{cartId}/product/quantity
    * Method: PUT
    * Description: Update quantity of item in cart
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/carts/01m97xhbfg8081tryrxqqrg73b/product/quantity](https://www.google.com/search?q=https://api.practicesoftwaretesting.com/carts/01m97xhbfg8081tryrxqqrg73b/product/quantity)
    * Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    * Request Body: Có (Required)
    * Content-Type: application/json


    ### 2. Parameters

    * `cartId` (String, path, bắt buộc): Cart ID (ví dụ trong ảnh: `01m97xhbfg8081tryrxqqrg73b`)


    ### 3. Request Body

    Content-Type: application/json

    Payload:

    * `product_id`: String – Mã định danh sản phẩm (ví dụ: "01M97X793QSSGW6222RVCVAGZ0")
    * `quantity`: Number/Integer – Số lượng cập nhật mới (ví dụ: 5)


    ### 4. Response

    Response Code: 200

    Response Body:

    * `result`: String – Kết quả thao tác (ví dụ: "item added or updated")


    ### 5. Response Headers

    * `cache-control`: no-cache,private
    * `content-length`: 54
    * `content-type`: application/json


  ## DELETE /carts/{cartId}/product/{productId}

    ### 1. Endpoint

    * Module: Cart
    * Endpoint: /carts/{cartId}/product/{productId}
    * Method: DELETE
    * Description: Delete product from cart / Delete a product from Cart
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/carts/01m97xhbfg8081tryrxqqrg73b/product/01M97X793QSSGW6222RVCVAGZ0](https://www.google.com/search?q=https://api.practicesoftwaretesting.com/carts/01m97xhbfg8081tryrxqqrg73b/product/01M97X793QSSGW6222RVCVAGZ0)
    * Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    * Request Body: Không có


    ### 2. Parameters

    * `cartId` (String, path, bắt buộc): The cartId parameter in path (ví dụ trong ảnh: `01m97xhbfg8081tryrxqqrg73b`)
    * `productId` (String, path, bắt buộc): The cartId parameter in path (mô tả hiển thị trong ảnh cho `productId` là "The cartId parameter in path", giá trị mẫu: `01M97X793QSSGW6222RVCVAGZ0`)


    ### 3. Request Body

    Không có Request Body.

    ### 4. Response

    Response Code: 204 (Successful operation – không có Response Body trong ảnh)

    ### 5. Response Headers

    * `cache-control`: no-cache,private

  ## DELETE /carts/{cartId}

    ### 1. Endpoint

    * Module: Cart
    * Endpoint: /carts/{cartId}
    * Method: DELETE
    * Description: Delete Cart
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/carts/01m97xhbfg8081tryrxqqrg73b](https://www.google.com/search?q=https://api.practicesoftwaretesting.com/carts/01m97xhbfg8081tryrxqqrg73b)
    * Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    * Request Body: Không có


    ### 2. Parameters

    * `cartId` (String, path, bắt buộc): The cartId parameter in path (ví dụ trong ảnh: `01m97xhbfg8081tryrxqqrg73b`)


    ### 3. Request Body

    Không có Request Body.

    ### 4. Response

    Response Code: 204 (Successful operation – không có Response Body trong ảnh)

    ### 5. Response Headers

    * `cache-control`: no-cache,private


## INVOICE


  ## GET /invoices

    ### 1. Endpoint

    * Module: Invoice
    * Endpoint: /invoices
    * Method: GET
    * Description: Retrieve all invoices (`admin` retrieves all invoices, `user` retrieves only related invoices)
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/invoices?page=1](https://www.google.com/search?q=https://api.practicesoftwaretesting.com/invoices%3Fpage%3D1)
    * Authentication: Có Bearer Token trong header `Authorization` (trong curl) và biểu tượng ổ khóa trên endpoint
    * Request Body: Không có


    ### 2. Parameters

    * `page` (Integer, query, không bắt buộc theo hiển thị): pagenumber (ví dụ trong ảnh: `1`)


    ### 3. Request Body

    Không có Request Body.

    ### 4. Response

    Response Code: 200

    Response Body:

    * `current_page`: Number/Integer – Trang hiện tại (ví dụ: 1)
    * `data`: Array of Objects – Danh sách hóa đơn, mỗi phần tử gồm:
    * `id`: String – Mã định danh hóa đơn
    * `user_id`: String – Mã định danh người dùng
    * `invoice_number`: String – Số hóa đơn (ví dụ: "INV-2026000042")
    * `invoice_date`: String – Ngày lập hóa đơn
    * `status`: String – Trạng thái hóa đơn (ví dụ: "SHIPPED")
    * `total`: Number – Tổng tiền
    * `subtotal`: Number/Null – Tạm tính
    * `billing_street`: String – Đường thanh toán
    * `billing_city`: String – Thành phố thanh toán
    * `billing_state`: String – Bang/Tỉnh thanh toán
    * `billing_country`: String – Quốc gia thanh toán
    * `billing_postal_code`: String – Mã bưu chính thanh toán
    * `additional_discount_percentage`: Number/Null – Phần trăm giảm giá thêm
    * `additional_discount_amount`: Number/Null – Số tiền giảm giá thêm
    * `invoicelines`: Array of Objects – Danh sách chi tiết dòng hóa đơn (mỗi phần tử gồm `id`, `invoice_id`, `product_id`, `unit_price`, `quantity`, `discount_percentage`, `discounted_price`, `product`, ...)


    ### 5. Response Headers

    * `cache-control`: no-cache,private
    * `content-length`: 6250
    * `content-type`: application/json


  ## POST /invoices

    ### 1. Endpoint

    * Module: Invoice
    * Endpoint: /invoices
    * Method: POST
    * Description: Store new invoice
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/invoices](https://api.practicesoftwaretesting.com/invoices)
    * Authentication: Có Bearer Token trong header `Authorization` (trong curl) và biểu tượng ổ khóa trên endpoint
    * Request Body: Có (Required)
    * Content-Type: application/json



    ### 2. Parameters

    Không có Parameters.

    ### 3. Request Body

    Content-Type: application/json

    Schema: Invoice request object

    Các trường dữ liệu:

    * `billing_street`: String – Tên đường thanh toán
    * `billing_city`: String – Thành phố thanh toán
    * `billing_state`: String – Bang/Tỉnh thanh toán
    * `billing_country`: String – Quốc gia thanh toán
    * `billing_postal_code`: String – Mã bưu chính thanh toán
    * `payment_method`: String – Phương thức thanh toán (ví dụ: "bank-transfer")
    * `cart_id`: String – Mã định danh giỏ hàng (ví dụ: "01m9808gzrps6smjdna0pgvkbs")
    * `payment_details`: Object – Thông tin chi tiết thanh toán:
    * `bank_name`: String – Tên ngân hàng
    * `account_name`: String – Tên tài khoản
    * `account_number`: String – Số tài khoản





    ### 4. Response

    Response Code: 422 (trong ảnh chụp màn hình: Error: response status is 422)

    Response Body (khi lỗi 422 trong ảnh):

    * `billing_country`: Array of Strings – Thông báo lỗi xác thực địa chỉ/quốc gia (ví dụ: `["The billing_country does not match the entered address. The city does not belong to the selected country."]`)



    ### 5. Response Headers

    * `cache-control`: no-cache,private
    * `content-type`: application/json


  ## GET /invoices/{invoiceId}

    ### 1. Endpoint

    * Module: Invoice
    * Endpoint: /invoices/{invoiceId}
    * Method: GET
    * Description: Retrieve specific invoice
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/invoices/01m97zcdqk0bwhj1fmdas405ps](https://www.google.com/search?q=https://api.practicesoftwaretesting.com/invoices/01m97zcdqk0bwhj1fmdas405ps)
    * Authentication: Có Bearer Token trong header `Authorization` (trong curl) và biểu tượng ổ khóa trên endpoint
    * Request Body: Không có


    ### 2. Parameters

    * `invoiceId` (String, path, bắt buộc): The invoiceId parameter in path (ví dụ trong ảnh: `01m97zcdqk0bwhj1fmdas405ps`)


    ### 3. Request Body

    Không có Request Body.

    ### 4. Response

    Response Code: 200

    Response Body:

    * `id`: String – Mã định danh hóa đơn
    * `invoice_date`: String – Ngày lập hóa đơn
    * `additional_discount_percentage`: Number/Null – Phần trăm giảm giá thêm
    * `additional_discount_amount`: Number – Số tiền giảm giá thêm
    * `eco_discount_percentage`: Number – Phần trăm giảm giá sinh thái
    * `eco_discount_amount`: Number – Số tiền giảm giá sinh thái
    * `invoice_number`: String – Số hóa đơn (ví dụ: "INV-2026000007")
    * `billing_street`: String – Đường thanh toán
    * `billing_city`: String – Thành phố thanh toán
    * `billing_state`: String – Bang/Tỉnh thanh toán
    * `billing_country`: String – Quốc gia thanh toán
    * `billing_postal_code`: String – Mã bưu chính thanh toán
    * `subtotal`: Number – Tạm tính
    * `total`: Number – Tổng tiền
    * `status`: String – Trạng thái hóa đơn (ví dụ: "ON_HOLD")
    * `status_message`: String/Null – Thông điệp trạng thái
    * `created_at`: String – Thời điểm tạo
    * `user_id`: String/Null – Mã định danh người dùng
    * `invoicelines`: Array of Objects – Danh sách chi tiết dòng hóa đơn (mỗi phần tử gồm `id`, `invoice_id`, `product_id`, `unit_price`, `quantity`, `discount_percentage`, `discounted_price`, `product`, ...)


    ### 5. Response Headers

    * `cache-control`: no-cache,private
    * `content-length`: 1089
    * `content-type`: application/json


  ## PUT /invoices/{invoiceId}

    ### 1. Endpoint

    * Module: Invoice
    * Endpoint: /invoices/{invoiceId}
    * Method: PUT
    * Description: Update specific invoice
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/invoices/01m97zcdqk0bwhj1fmdas405ps](https://www.google.com/search?q=https://api.practicesoftwaretesting.com/invoices/01m97zcdqk0bwhj1fmdas405ps)
    * Authentication: Có Bearer Token trong header `Authorization` (trong curl) và biểu tượng ổ khóa trên endpoint
    * Request Body: Có (Required)
    * Content-Type: application/json


    ### 2. Parameters

    * `invoiceId` (String, path, bắt buộc): The invoiceId parameter in path (ví dụ trong ảnh: `01m97zcdqk0bwhj1fmdas405ps`)


    ### 3. Request Body

    Content-Type: application/json

    Schema: Invoice request object

    Các trường dữ liệu:

    * `billing_street`: String – Tên đường thanh toán
    * `billing_city`: String – Thành phố thanh toán
    * `billing_state`: String – Bang/Tỉnh thanh toán
    * `billing_country`: String – Quốc gia thanh toán
    * `billing_postal_code`: String – Mã bưu chính thanh toán
    * `payment_method`: String – Phương thức thanh toán (ví dụ: "bank-transfer")
    * `cart_id`: String – Mã định danh giỏ hàng
    * `payment_details`: Object – Thông tin chi tiết thanh toán:
    * `bank_name`: String – Tên ngân hàng
    * `account_name`: String – Tên tài khoản
    * `account_number`: String – Số tài khoản


    ### 4. Response

    Response Code: 422 (trong ảnh chụp màn hình: Error: response status is 422)

    Response Body (khi lỗi 422 trong ảnh):

    * `billing_country`: Array of Strings – Thông báo lỗi xác thực địa chỉ/quốc gia (ví dụ: `["The billing_country does not match the entered address. The city does not belong to the selected country."]`)


    ### 5. Response Headers

    * `cache-control`: no-cache,private
    * `content-type`: application/json


## PAYMENT

  ## POST /payment/check

    ### 1. Endpoint

    * Module: Payment
    * Endpoint: /payment/check
    * Method: POST
    * Description: Check payment
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/payment/check](https://api.practicesoftwaretesting.com/payment/check)
    * Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    * Request Body: Có (Required)
    * Content-Type: application/json


    ### 2. Parameters

    Không có Parameters.

    ### 3. Request Body

    Content-Type: application/json

    Schema: Payment request object

    Các trường dữ liệu:

    * `payment_method`: String – Phương thức thanh toán (ví dụ trong ảnh: `"buy-now-pay-later"`)


    ### 4. Response

    Response Code: 200

    Response Body:

    * `message`: String – Thông báo kết quả thanh toán (ví dụ trong ảnh: `"Payment was successful"`)


    ### 5. Response Headers

    * `cache-control`: no-cache,private
    * `content-length`: 55
    * `content-type`: application/json


## CATEGORIES

  ## GET /categories

    # 1. Endpoint
    Module: Category
    Endpoint: /categories
    Method: GET
    Description: Lấy danh sách tất cả danh mục sản phẩm
    Base URL: https://api.practicesoftwaretesting.com
    Authentication: Không yêu cầu Bearer Token
    Request Body: Không có

    # 2. Parameters

    Không có Parameters.

    Headers:
    - Accept: application/json

    # 3. Response

    Response Code: 200 – OK

    Response Body:

    Array – Danh sách danh mục

    Mỗi phần tử gồm:
    - id: String – ID danh mục
    - name: String – Tên danh mục
    - slug: String – Đường dẫn định danh của danh mục
    - parent_id: String / Null – ID danh mục cha

    # 4. Response Headers

    - cache-control: max-age-120, public
    - content-length: 429
    - content-type: application/json

  ## GET /categories/tree

    # 1. Endpoint

    Module: Category
    Endpoint: /categories/tree
    Method: GET
    Description: Retrieve all categories (including subcategories)
    Base URL: https://api.practicesoftwaretesting.com
    Request URL: https://api.practicesoftwaretesting.com/categories/tree
    Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    Request Body: Không có

    # 2. Parameters

    by_category_slug (String, query, không bắt buộc): Parent category slug

    # 3. Request Body

    Không có Request Body.

    # 4. Response

    - Response Code: 200
    - Response Body: (mảng các đối tượng danh mục, mỗi phần tử gồm)
        - id: String – Mã định danh danh mục
        - name: String – Tên danh mục (ví dụ: "Hand Tools", "Hammer", "Hand Saw", "Wrench", "Screwdriver", "Pliers", "Chisels")
        - slug: String – Đường dẫn rút gọn của danh mục
        - parent_id: String hoặc null – Mã danh mục cha (null nếu là danh mục gốc)
        - sub_categories: Array of Objects – Danh sách các danh mục con (cấu trúc tương tự: id, name, slug, parent_id, sub_categories)

    # 5. Response Headers

    - cache-control: max-age=120,public
    - content-length: 466
    - content-type: application/json

  ## GET /categories/search

    # 1. Endpoint

    Module: Category
    Endpoint: /categories/search
    Method: GET
    Description: Retrieve specific categories matching the search query (tìm kiếm được thực hiện trên cột name)
    Base URL: https://api.practicesoftwaretesting.com
    Request URL: https://api.practicesoftwaretesting.com/categories/search?q=hand
    Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    Request Body: Không có

    # 2. Parameters

    q (String, query, bắt buộc): A query phrase (ví dụ trong ảnh: hand)

    # 3. Request Body

    Không có Request Body.

    # 4. Response

    Response Code: 200
    Response Body: (mảng các đối tượng danh mục khớp với từ khóa tìm kiếm, mỗi phần tử gồm)
        - id: String – Mã định danh danh mục
        - name: String – Tên danh mục (ví dụ: "Hand Tools", "Hammer", "Hand Saw", "Wrench", "Screwdriver", "Pliers", "Chisels")
        - slug: String – Đường dẫn rút gọn của danh mục
        - parent_id: String hoặc null – Mã danh mục cha
        - sub_categories: Array of Objects – Danh sách các danh mục con (id, name, slug, parent_id, sub_categories)

    # 5. Response Headers
    - cache-control: max-age=120,public
    - content-length: 261
    - content-type: application/json


## BRAND

  ## GET /brands

    ### 1. Endpoint

    * Module: Brand
    * Endpoint: /brands
    * Method: GET
    * Description: Retrieve all brands
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/brands](https://api.practicesoftwaretesting.com/brands)
    * Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    * Request Body: Không có


    ### 2. Parameters

    Không có Parameters.

    ### 3. Request Body

    Không có Request Body.

    ### 4. Response

    Response Code: 200

    Response Body (mảng các đối tượng thương hiệu, mỗi phần tử gồm):

    * `id`: String – Mã định danh thương hiệu
    * `name`: String – Tên thương hiệu (ví dụ: "ForgeFlex Tools", "MightyCraft Hardware")
    * `slug`: String – Đường dẫn rút gọn của thương hiệu


    ### 5. Response Headers

    * `cache-control`: max-age=120,public
    * `content-length`: 136
    * `content-type`: application/json


  ## GET /brands/search

    ### 1. Endpoint

    * Module: Brand
    * Endpoint: /brands/search
    * Method: GET
    * Description: Retrieve specific brands matching the search query (tìm kiếm được thực hiện trên cột `name`)
    * Base URL: [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
    * Request URL: [https://api.practicesoftwaretesting.com/brands/search?q=forge](https://api.practicesoftwaretesting.com/brands/search?q=forge)
    * Authentication: Không thể hiện yêu cầu Bearer Token trong ảnh
    * Request Body: Không có


    ### 2. Parameters

    * `q` (String, query, bắt buộc): A query phrase (ví dụ trong ảnh: `forge`)


    ### 3. Request Body

    Không có Request Body.

    ### 4. Response

    Response Code: 200

    Response Body (mảng các đối tượng thương hiệu khớp với từ khóa tìm kiếm, mỗi phần tử gồm):

    * `id`: String – Mã định danh thương hiệu
    * `name`: String – Tên thương hiệu (ví dụ: "ForgeFlex Tools")
    * `slug`: String – Đường dẫn rút gọn của thương hiệu


    ### 5. Response Headers

    * `cache-control`: max-age=120,public
    * `content-length`: 97
    * `content-type`: application/json