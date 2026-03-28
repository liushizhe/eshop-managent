<template>
  <a-modal
    :open="open"
    :title="formState.id ? '编辑商品' : '新增商品'"
    width="640px"
    destroy-on-close
    @cancel="emit('update:open', false)"
    @ok="handleSubmit"
  >
    <a-form layout="vertical" :model="formState">
      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="商品名称" required>
            <a-input v-model:value="formState.name" placeholder="请输入商品名称" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="商品分类" required>
            <a-select
              v-model:value="formState.categoryId"
              placeholder="请选择分类"
              :options="props.categoryOptions"
            />
          </a-form-item>
        </a-col>
      </a-row>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="商品价格" required>
            <a-input-number v-model:value="formState.price" :min="0" style="width: 100%" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="库存数量" required>
            <a-input-number v-model:value="formState.stock" :min="0" style="width: 100%" />
          </a-form-item>
        </a-col>
      </a-row>

      <a-form-item label="封面图片" required>
        <a-upload
          v-model:file-list="fileList"
          list-type="picture-card"
          accept="image/*"
          :max-count="1"
          :before-upload="handleBeforeUpload"
          @remove="handleRemove"
        >
          <div v-if="fileList.length === 0">
            <PlusOutlined />
            <div class="upload-text">选择图片</div>
          </div>
        </a-upload>
        <div class="upload-hint">
          选择图片后不会立即上传，点击“确定”时会随商品表单一起提交到后端。
        </div>
      </a-form-item>

      <a-form-item label="商品描述">
        <a-textarea
          v-model:value="formState.description"
          :rows="4"
          placeholder="请输入商品描述"
        />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { PlusOutlined } from '@ant-design/icons-vue'
import type { UploadFile, UploadProps } from 'ant-design-vue'
import { message, Upload } from 'ant-design-vue'
import { computed, reactive, ref, watch } from 'vue'
import type { ProductFormState, ProductItem } from '@/types/product'

const props = defineProps<{
  open: boolean
  current?: ProductItem | null
  categoryOptions: Array<{
    label: string
    value: string | number
  }>
}>()

const emit = defineEmits<{
  'update:open': [value: boolean]
  submit: [payload: ProductFormState]
}>()

const emptyState = (): ProductFormState => ({
  id: undefined,
  name: '',
  categoryId: undefined,
  price: 0,
  stock: 0,
  cover: '',
  coverFile: undefined,
  description: ''
})

const formState = reactive<ProductFormState>(emptyState())
const fileList = ref<UploadFile[]>([])

function buildFileList(value?: ProductItem | null) {
  if (!value?.cover) {
    return []
  }

  return [
    {
      uid: String(value.id),
      name: 'cover-image',
      status: 'done',
      url: value.cover
    }
  ] satisfies UploadFile[]
}

watch(
  () => props.current,
  (value) => {
    fileList.value = buildFileList(value)
    Object.assign(
      formState,
      value
        ? {
            id: value.id,
            name: value.name,
            categoryId: value.categoryId,
            price: value.price,
            stock: value.stock,
            cover: value.cover,
            coverFile: undefined,
            description: value.description || ''
          }
        : emptyState()
    )
  },
  { immediate: true }
)

const isValid = computed(() => {
  return Boolean(formState.name && formState.categoryId && (formState.cover || formState.coverFile))
})

const handleBeforeUpload: UploadProps['beforeUpload'] = (file) => {
  const isImage = file.type?.startsWith('image/')
  if (!isImage) {
    message.error('请上传图片格式文件')
    return Upload.LIST_IGNORE
  }

  fileList.value = [
    {
      uid: file.uid,
      name: file.name,
      status: 'done',
      originFileObj: file,
      thumbUrl: URL.createObjectURL(file)
    }
  ]
  formState.coverFile = file
  formState.cover = ''

  return false
}

function handleRemove() {
  fileList.value = []
  formState.coverFile = undefined
  formState.cover = ''
}

function handleSubmit() {
  if (!isValid.value) {
    return
  }

  emit('submit', { ...formState })
}
</script>

<style scoped>
.upload-text {
  margin-top: 8px;
}

.upload-hint {
  margin-top: 8px;
  color: #64748b;
  font-size: 12px;
  line-height: 1.6;
}
</style>
