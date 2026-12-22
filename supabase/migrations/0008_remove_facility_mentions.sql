-- Bỏ nhắc đến Nhà Nội Trú Thạnh Mỹ và Lưu Xá Emmanuel trong nội dung lĩnh vực
-- Lưu trú (theo file Word cập nhật của Hiển Linh). Chạy trong Supabase SQL Editor.
-- An toàn khi chạy nhiều lần; không xoá cơ sở nào khỏi database.
update public.programs set content = replace(replace(content,
  'Lâm Đồng - Nhà Nội Trú Thạnh Mỹ; ', ''),
  ', hiện tại DNXH Hiển Linh có hai cơ sở: đường Xô Viết Nghệ Tĩnh, Thị Nghè (Lưu Xá Emmanuel 1) và đường Lũy Bán Bích, Tân Bình (Lưu Xá Emmanuel 2).', '.')
where slug = 'luu-tru';

-- Kiểm tra: cả hai cột phải là false.
select content like '%Thạnh Mỹ%' as con_thanh_my, content like '%Emmanuel%' as con_emmanuel
from public.programs where slug = 'luu-tru';
