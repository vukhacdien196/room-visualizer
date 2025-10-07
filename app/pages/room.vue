<template>
  <div class="canvas-container">
    <app-topbar />
    <ClientOnly>
      <v-stage :config="configKonva" ref="stage">
        <!-- background -->
        <v-layer>
          <v-image ref="imageRef" :config="imageConfig" />
        </v-layer>
        <!-- rectangles -->
        <v-layer ref="layer">
          <!-- <v-shape v-for="wall in walls" :key="wall.id" :config="getWallShapeConfig(wall)" /> -->

          <v-image ref="imageRef" :config="imageObjConfig" />
        </v-layer>
        <!-- action -->
        <v-layer ref="layerSelect">
          <v-line v-for="wall in wallAreas" :key="wall.GUID + '-path'" :config="getWallPathConfig(wall)"
            @click="handleWallClick" @mousedown="handleMouseDown" @mousemove="handleMouseMove"
            @mouseup="handleMouseUp" />
          <v-transformer v-if="selectedWall" ref="transformerRef" :config="{
            draggable: false,
            rotateEnabled: false,
            boundBoxFunc: boundBoxFunc
          }" />
        </v-layer>
      </v-stage>
    </ClientOnly>
    <app-action />
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'pages'
})
import AppTopbar from '@/components/room/AppTopbar.vue'
import AppAction from '@/components/room/AppAction.vue'
import { ref, useTemplateRef, onMounted, onUnmounted, nextTick, computed } from 'vue';
import dataInfo from '@/assets/data/bathroom.js';

const stageRef = useTemplateRef('stage');
const layerRef = useTemplateRef('layer');

// Quản lý hình ảnh và kích thước
const imageRef = useTemplateRef('imageRef');

const isSelecting = ref(false);
const selectedWall = ref(null);
const transformerRef = useTemplateRef('transformerRef'); // Shared transformer for both walls and rectangles

// Lưu trữ scale của từng wall khi được resize
const wallScales = ref({});
// Theo dõi kích thước cửa sổ
const windowSize = ref({
  width: typeof window !== 'undefined' ? window.innerWidth : 1000,
  height: typeof window !== 'undefined' ? window.innerHeight : 800,
});

// Cấu hình Stage với kích thước responsive
const configKonva = ref({
  width: windowSize.value.width,
  height: windowSize.value.height, // Trừ đi chiều cao của thanh topbar
});

const image = ref(null);
const imageConfig = ref({
  image: null,
  width: windowSize.value.width,
  height: windowSize.value.height, // Trừ đi chiều cao của thanh topbar
});

const imageObj = ref(null);
const imageObjConfig = ref({
  image: null,
  width: windowSize.value.width,
  height: windowSize.value.height, // Trừ đi chiều cao của thanh topbar
});

const updateImageSize = () => {
  if (!image.value) return;

  const img = image.value;
  const stageWidth = windowSize.value.width;
  const stageHeight = windowSize.value.height;
  console.log('updateImageSize', img.width, img.height);

  const imageRatio = img.width / img.height;
  const stageRatio = stageWidth / stageHeight;

  let width, height;

  if (imageRatio > stageRatio) {
    height = stageHeight;
    width = height * imageRatio;
  } else {
    width = stageWidth;
    height = width / imageRatio;
  }

  // Đảm bảo ảnh luôn lớn hơn hoặc bằng kích thước stage
  const scale = Math.max(
    stageWidth / width,
    stageHeight / height,
    1
  );

  width *= scale;
  height *= scale;

  imageConfig.value = {
    image: img,
    width,
    height: height,
    x: (stageWidth - width) / 2,
    y: (stageHeight - height) / 2
  };
};


const updateImageObjSize = () => {
  if (!imageObj.value) return;

  const img = imageObj.value;
  const stageWidth = windowSize.value.width;
  const stageHeight = windowSize.value.height;

  const imageRatio = img.width / img.height;
  const stageRatio = stageWidth / stageHeight;

  let width, height;

  if (imageRatio > stageRatio) {
    height = stageHeight;
    width = height * imageRatio;
  } else {
    width = stageWidth;
    height = width / imageRatio;
  }

  // Đảm bảo ảnh luôn lớn hơn hoặc bằng kích thước stage
  const scale = Math.max(
    stageWidth / width,
    stageHeight / height,
    1
  );

  width *= scale;
  height *= scale;

  imageObjConfig.value = {
    image: img,
    width,
    height: height,
    x: (stageWidth - width) / 2,
    y: (stageHeight - height) / 2
  };
};

// Xử lý resize window
const handleResize = () => {
  windowSize.value = {
    width: window.innerWidth,
    height: window.innerHeight,
  };
  configKonva.value = {
    width: windowSize.value.width,
    height: windowSize.value.height,
  };
  updateImageSize();
  updateImageObjSize();
  //resizeWalls();
  nextTick(() => {
    if (stageRef.value) stageRef.value.getNode().batchDraw()
  })
};

onMounted(() => {
  const img = new window.Image();
  img.onload = () => {
    image.value = img;
    imageConfig.value.image = img;
    updateImageSize();
  };
  img.src = dataInfo.BackgroundImageUrl;
  const imgObj = new window.Image();

  imgObj.onload = () => {
    imageObj.value = img;
    imageObjConfig.value.image = img;
    updateImageObjSize();
  };
  imgObj.src = dataInfo.RoomImageUrl;
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});

function calculateSkewX(angleInDegrees) {
  // Chuyển đổi từ độ sang radian
  const angleInRadians = angleInDegrees * (Math.PI / 180);
  return angleInRadians;
}

function calculateSkewXFromPoints(blX, blY, tlX, tlY, brX, brY) {
  // Vector cạnh bên trái (TopLeft - BottomLeft)
  const v1X = tlX - blX;
  const v1Y = tlY - blY;

  // Tính góc nghiêng so với trục X (radian)
  const skewX = Math.atan2(v1Y, v1X);

  return skewX;
}
const wallAreas = computed(() => {
  if (!imageConfig.value.width || !imageConfig.value.height) return []

  // Tính offset để căn chỉnh wall areas với image
  const offsetX = imageConfig.value.x || 0
  const offsetY = imageConfig.value.y || 0

  // Scale dựa trên tỷ lệ của image thay vì stage để đảm bảo wall areas khớp với image
  const imageScaleX = imageConfig.value.width / dataInfo.Width
  const imageScaleY = imageConfig.value.height / dataInfo.Height

  return dataInfo.SetDesign.WallAreas.map(wall => {
    // Lấy scale đã lưu của wall này (mặc định là 1 nếu chưa có)
    const wallScale = wallScales.value[wall.GUID] || { x: 1, y: 1 }

    // Sử dụng trực tiếp tọa độ pixel đã convert, scale theo tỷ lệ image và wall scale
    const blX = wall.BottomLeft[0] * imageScaleX * wallScale.x
    const blY = wall.BottomLeft[1] * imageScaleY * wallScale.y
    const tlX = wall.TopLeft[0] * imageScaleX * wallScale.x
    const tlY = wall.TopLeft[1] * imageScaleY * wallScale.y
    const trX = wall.TopRight[0] * imageScaleX * wallScale.x
    const trY = wall.TopRight[1] * imageScaleY * wallScale.y
    const brX = wall.BottomRight[0] * imageScaleX * wallScale.x
    const brY = wall.BottomRight[1] * imageScaleY * wallScale.y

    // Tính maxY dựa trên image height đã scale
    const maxY = dataInfo.Height * imageScaleY

    const points = [
      tlX + offsetX, maxY - tlY + offsetY, // TopLeft
      trX + offsetX, maxY - trY + offsetY, // TopRight
      brX + offsetX, maxY - brY + offsetY,  // BottomRight
      blX + offsetX, maxY - blY + offsetY, // BottomLeft
    ]

    console.log(`Wall ${wall.GUID} Points:`, points)
    return { ...wall, points, originalPoints: [...points] }
  })
});
// Xử lý resize wall areas
const boundBoxFunc = (oldBox, newBox) => {
  // Đảm bảo kích thước tối thiểu
  if (newBox.width < 20 || newBox.height < 20) {
    return oldBox;
  }

  // Giới hạn kích thước tối đa (không vượt quá 2x kích thước gốc)
  const maxWidth = oldBox.width * 2;
  const maxHeight = oldBox.height * 2;

  let finalBox = newBox;
  if (newBox.width > maxWidth || newBox.height > maxHeight) {
    finalBox = {
      ...newBox,
      width: Math.min(newBox.width, maxWidth),
      height: Math.min(newBox.height, maxHeight)
    };
  }

  // Lưu scale của wall khi được resize
  if (selectedWall.value) {
    const scaleX = finalBox.width / oldBox.width;
    const scaleY = finalBox.height / oldBox.height;

    // Cập nhật scale cho wall được chọn
    wallScales.value[selectedWall.value.GUID] = {
      x: (wallScales.value[selectedWall.value.GUID]?.x || 1) * scaleX,
      y: (wallScales.value[selectedWall.value.GUID]?.y || 1) * scaleY
    };

    console.log(`Wall ${selectedWall.value.GUID} scale updated:`, wallScales.value[selectedWall.value.GUID]);
  }

  return finalBox;
}


// Shape ở Layer 2 (fill gạch)
function getWallShapeConfig(wall) {
  return {
    sceneFunc: (ctx, shape) => {
      ctx.beginPath();
      ctx.moveTo(wall.points[0], wall.points[1]);
      for (let i = 2; i < wall.points.length; i += 2) {
        ctx.lineTo(wall.points[i], wall.points[i + 1]);
      }
      ctx.closePath();
      ctx.fillStrokeShape(shape);
    },
    fillPatternImage: tileImg,
    fillPatternScale: wall.patternScale,
    fillPatternRepeat: "repeat",
    stroke: "rgba(0,0,0,0.3)",
    strokeWidth: 1,
  };
}

// Path ở Layer 3 (tương tác)
function getWallPathConfig(wall) {
  return {
    points: wall.points,
    stroke: "blue", //selectedWall.value?.GUID === wall.GUID ? "blue" : "transparent",
    strokeWidth: 1,
    closed: true,
    draggable: false, // Không cho phép di chuyển, chỉ resize
    opacity: 1,//selectedWall.value?.GUID === wall.GUID ? 0.4 : 0.1,
    GUID: wall.GUID,
  };
}

// Xử lý click vào wall
const handleWallClick = (e) => {
  const clickedWallId = e.target.attrs.GUID;
  const wall = wallAreas.value.find(w => w.GUID === clickedWallId);

  if (selectedWall.value?.id === clickedWallId) {
    // Deselect if clicking same wall
    selectedWall.value = null;
  } else {
    // Select new wall
    selectedWall.value = wall;
  }

  // Update transformer
  if (transformerRef.value) {
    if (selectedWall.value) {
      transformerRef.value.getNode().nodes([e.target]);
    } else {
      transformerRef.value.getNode().nodes([]);
    }
    transformerRef.value.getNode().getLayer().batchDraw()
  }
};

const handleMouseDown = (e) => {
  console.log('handleMouseDown', e.target, e.target.getStage());
  // do nothing if we mousedown on any shape
  if (e.target !== e.target.getStage()) {
    return;
  }

  // start selection rectangle
  isSelecting.value = true;
};

const handleMouseMove = (e) => {
  // do nothing if we didn't start selection
  if (!isSelecting.value) {
    return;
  }

  // const pos = e.target.getStage().getPointerPosition();
  // selectionRectangle.x2 = pos.x;
  // selectionRectangle.y2 = pos.y;
};

const handleMouseUp = () => {
  console.log('handleMouseUp');

  // do nothing if we didn't start selection
  if (!isSelecting.value) {
    return;
  }

  isSelecting.value = false;
  // console.log('selectionRectangle', selectionRectangle);
  // // update visibility in timeout, so we can check it in click event
  // setTimeout(() => {
  //   selectionRectangle.visible = false;
  // });

  // const selBox = {
  //   x: Math.min(selectionRectangle.x1, selectionRectangle.x2),
  //   y: Math.min(selectionRectangle.y1, selectionRectangle.y2),
  //   width: Math.abs(selectionRectangle.x2 - selectionRectangle.x1),
  //   height: Math.abs(selectionRectangle.y2 - selectionRectangle.y1),
  // };

  // const selected = rectangles.value.filter(rect => {
  //   // Check if rectangle intersects with selection box
  //   return Konva.Util.haveIntersection(selBox, getClientRect(rect));
  // });

  // selectedIds.value = selected.map(rect => rect.id);
};

</script>

<style lang="scss" scoped>
.canvas-container {
  position: relative;
  //top: 3rem; // Height of the top bar
  width: 100vw;
  height: 100vh; // Adjust height to account for top bar
  overflow: hidden;

  :deep(.konvajs-content) {
    width: 100% !important;
    height: 100% !important;
  }
}
</style>
