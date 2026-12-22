-- Thêm chỗ lưu album ảnh cho từng cơ sở, để sửa được trong trang quản trị.
-- Chạy trong Supabase SQL Editor. An toàn khi chạy lại, không đổi dữ liệu đang có.
alter table public.facilities add column if not exists gallery jsonb;

-- Kiểm tra: phải ra 1 dòng "gallery | jsonb".
select column_name, data_type from information_schema.columns
where table_schema = 'public' and table_name = 'facilities' and column_name = 'gallery';
