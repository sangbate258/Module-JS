# Module-JS
- Là cách chia các mã (chức năng của project) ra thành nhiều file riêng biệt khác nhau thay vì viết tất cả trong 1 file js
- Ví dụ app.js sẽ là nơi import tất cả các chức năng (các files) từ nhiều nơi khác nhau và chạy nó
- Chỉ được có duy nhất một export default, Có thể có nhiều export nhiều thứ và dùng destructuring (object) để lấy các export đó ra thông qua export default
- ./ Là tìm ở cùng cấp
- ../ chui ra tìm ở cấp cha (đi lên 1 cấp)
- kết hợp nhiều cấp ../../ là chui ra tìm cấp 2 (đi lên 2 cấp nghĩa là trên cha 1 bậc)