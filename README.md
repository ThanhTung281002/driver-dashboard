# DASHBOARD DRIVER 


## Thiết kế hệ thống FE: 

Làm theo góc nhìn state driven UI. 

### Các trạng thái của hệ thống: 
Các state cần quan tâm là: trạng thái tài xế, trạng thái đơn hàng, trạng thái negotiating, trạng thái UI. 

**1. Trạng thái của drivers:**
1. IDLE            - rảnh, có thể nhận đơn 
2. BUSY            - đang xử lí đơn hàng nào đó 
> Note: mình không xài offline vì cảm giác không cần thiết vì chỉ khi vào thì mới online thì FE mới quan tâm cần hiển thị gì? 

**2. Trạng thái của order:**
1. NEW 
2. NEGOTIATING
3. ACCEPTED
4. PICKING_UP 
5. DELIVERING 
6. COMPLETED 
7. CANCELLED 


**3. Trạng thái của negotiating:**
PHASE: 
1. IDLE             - đang không trong tiến trình thương lượng nào
2. READY            - sẵn sàng để thương lượng 
3. PROCESSING       - đang xử lí 

RESULT: 
1. NONE             - chưa có kết quả
2. ACCEPTED         - thương lượng được chấp thuận. 
3. REJECTED         - thương lượng bị từ chối 






### Thiết kế biến state: 
```javascript
const state = {
    driver: {
        id: "DRV001", 
        name, "Nguyen Van A", 
        status: "IDLE", // "IDLE" | "BUSY"
    }, 

    suggestedOrders: {
        list: [],       // đơn được gợi ý tới cho tài xế
        loading: false // loading cho nó riêng khác với loading UI (à hay thật)
    },

    driverOrders: {
        activeOrderId: null, // đơn đang làm 
        all: [] // tất cả các đơn đã hủy/hoàn thành/đang xử lí 
    },

    negotiating: {
        phase: "IDLE" | "READY" | "PROCESSING",
        result: "NONE" | "ACCEPTED" | "REJECTED", 
        targetOrderId: null, 
        price: null
    }

    ui: {
        loading: false,
        disabled: false, 
        error: null // để hiển thị thông báo
    }
}
```
> Note: Trong dashboard thì gồm 2 phần chính, work session của driver (trạng thái đơn hiện tại nếu đang xử lí một đơn hoặc list ra các đơn mới, và phần còn lại là hiển thị step hiện tại của đơn hàng đang xử lí (hoặc gì đó khác nếu như đang có đơn mới, mình chưa hình dung ra, sẽ vừa thiết kế vừa suy nghĩ tiếp, cảm giác khi phân rõ state ra thì có thể làm một cách tự do và rõ ràng về mặt state đối với UI hơn))


### Biểu đồ state của hệ thống: 
Sẽ biểu diễn theo như sau: driver state / order state: 
trong đó negotiating thì sẽ có các phase như idle, 

```mermaid
stateDiagram-v2

    [*] --> A
    A --> B 
    B --> C : accepted 
    C --> D 
    D --> E
    E --> F 
    F --> A

    

    D --> G
    E --> G
    
    G --> A

    B --> A : rejected

    A: IDLE_NEW
    B: BUSY_NEGOTIATING
    C: BUSY_ACCEPTED
    D: BUSY_PICKING-UP
    E: BUSY_DELIVERING
    F: BUSY_COMPLETED 
    G: BUSY_CANCELLED

    state B {
        [*] --> IDLE
        IDLE --> READY 
        READY --> PROCESSING 
        PROCESSING --> IDLE : accepted 
        PROCESSING --> IDLE : rejected
    }

    state A {
        [*] --> WAITING : socket
        WAITING --> FOUND
        WAITING --> ERROR 
    }

```
