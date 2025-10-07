<template>
  <div class="card flex flex-col gap-3 pl-8 lg:pl-16">
    <div class="title-main text-ani-item show text-gray-300 mb-4">
      <!-- <h2>Về chúng tôi</h2> -->
      <div class="text-inner words chars splitting flex gap-2" style="--word-total: 3; --char-total: 10;">
        <span class="word"
          data-word="Về" style="--word-index: 0;"><span class="char" data-char="V"
            style="--char-index: 0;">V</span><span class="char" data-char="ề"
            style="--char-index: 1;">ề</span></span><span class="whitespace"> </span><span class="word"
          data-word="chúng" style="--word-index: 1;"><span class="char" data-char="c"
            style="--char-index: 2;">c</span><span class="char" data-char="h" style="--char-index: 3;">h</span><span
            class="char" data-char="ú" style="--char-index: 4;">ú</span><span class="char" data-char="n"
            style="--char-index: 5;">n</span><span class="char" data-char="g"
            style="--char-index: 6;">g</span></span><span class="whitespace"> </span><span class="word" data-word="tôi"
          style="--word-index: 2;"><span class="char" data-char="t" style="--char-index: 7;">t</span><span class="char"
            data-char="ô" style="--char-index: 8;">ô</span><span class="char" data-char="i"
            style="--char-index: 9;">i</span></span></div>
    </div>
    <!-- <div class="font-bold text-2xl text-gray-500 mb-4">Về chúng tôi</div> -->
    <div class="flex flex-col about-us-contetnt">
      <div
        v-animateonscroll="{ enterClass: 'animate-enter fade-in-10 slide-in-from-l-8 animate-duration-1000', leaveClass: 'animate-leave fade-out-0' }"
        class="w-6/12 text-justify bg-gray-100 p-6 pr-46 rounded-tr-[5rem] rounded-bl-[3rem] border border-gray-300 shadow-lg">
        <p class="text-gray-800 leading-relaxed mb-4">
          Với đội ngũ quản lý nhiều năm kinh nghiệm trong ngành và định hướng
          phát triển của Nhà sáng lập. Chúng tôi là nhà phân phối chuyên nghiệp trong lĩnh vực gạch ốp lát, với hệ thống
          vận hành được tổ chức bài bản: sở hữu hệ thống kho bãi quy mô lớn, bố trí tại các vị trí chiến lược tại thủ
          đô, đảm bảo khả năng cung ứng hàng hóa nhanh chóng và linh hoạt.
        </p>
        <p class="text-gray-800 leading-relaxed mb-4">
          Đội xe vận chuyển được đầu tư bài bản, sẵn sàng đáp ứng nhu cầu giao hàng số lượng lớn trong thời gian ngắn,
          kể cả trong mùa cao điểm.
        </p>
        <p class="text-gray-800 leading-relaxed mb-4">
          Cùng đội ngũ nhân sự gắn bó, giàu kinh nghiệm và am hiểu thị trường và được đào tạo chuyên sâu, chúng tôi luôn
          đồng hành và hỗ trợ đại lý kịp thời, hiệu quả.
        </p>
        <p class="text-gray-800 leading-relaxed mb-4">
          Không chỉ dừng lại ở việc phân phối, chúng tôi mang đến giải pháp toàn diện: từ tư vấn lựa chọn mẫu mã phù hợp
          thị trường, cập nhật xu hướng mới, cho đến hỗ trợ lên phối cảnh tổng thể để giúp thúc đẩy hoạt động bán hàng,
          nâng cao sức cạnh tranh cho các đối tác đại lý.
        </p>
        <p class="text-gray-800 leading-relaxed mb-4">
          Danh mục sản phẩm của chúng tôi luôn được tuyển chọn kỹ lưỡng, đa dạng thuộc khúc cao cấp, thiết kế độc bản,
          chuyên dụng cho mỗi công trình, kết hợp cùng màu sắc tinh tế và công nghệ bề mặt hiện đại, tạo nên điểm khác
          biệt rõ rệt.
        </p>
        <p class="text-gray-800 leading-relaxed">
          Với tinh thần trách nhiệm và tư duy đổi mới không ngừng, chúng tôi cam kết mang đến cho khách hàng không chỉ
          là sản phẩm tốt mà còn là trải nghiệm dịch vụ vượt mong đợi.
        </p>
      </div>
      <div
        v-animateonscroll="{ enterClass: 'animate-enter fade-in-10 slide-in-from-r-8 animate-duration-1000', leaveClass: 'animate-leave fade-out-0' }"
        class="self-end w-7/12 -mt-84 lg:-mt-24">
        <video class="rounded-2xl" src="https://amy.vn/pictures/files/video/video.mp4" controls></video>
      </div>

    </div>
  </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.title-main {
  position: relative;
    display: block;
    width: auto;
    height: auto;
    z-index: 5;
    margin: 0 0 -.5rem;
    white-space: nowrap;
    text-transform: uppercase;
    line-height: 1;
    .text-inner{
      font-size: 7vw;
      font-optical-sizing: auto;
        font-weight: 600;
        font-style: normal;
        span{
          line-height: 1;
        }
    }
        .splitting {
          
          .char {
            
          }
        }
}
</style>
