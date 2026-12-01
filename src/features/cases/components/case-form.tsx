import { zodResolver } from '@hookform/resolvers/zod'
import { Box, Button, MenuItem, Stack, TextField } from '@mui/material'
import { useForm } from 'react-hook-form'
import { CASE_PRIORITIES, CASE_STATUSES, type CaseItem } from '../types/case'
import { caseFormSchema, type CaseFormValues } from '../types/case-schema'

type Props = {
  initial?: CaseItem
  submitting: boolean
  onSubmit: (values: CaseFormValues) => void
  onCancel: () => void
}

// 登録と編集で同じフォームを使う。バリデーションは Zod スキーマ（types/case-schema.ts）が担当し、
// このコンポーネントは「入力部品とスキーマの接続」に専念する。
export function CaseForm({ initial, submitting, onSubmit, onCancel }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CaseFormValues>({
    resolver: zodResolver(caseFormSchema),
    defaultValues: {
      title: initial?.title ?? '',
      clientName: initial?.clientName ?? '',
      assignee: initial?.assignee ?? '',
      status: initial?.status ?? '未着手',
      priority: initial?.priority ?? '中',
      dueDate: initial?.dueDate ?? '',
      amount: initial?.amount != null ? String(initial.amount) : '',
      notes: initial?.notes ?? '',
    },
  })

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Stack spacing={3} sx={{ maxWidth: 640 }}>
        <TextField
          label="件名"
          {...register('title')}
          error={!!errors.title}
          helperText={errors.title?.message}
          fullWidth
        />
        <TextField
          label="取引先"
          {...register('clientName')}
          error={!!errors.clientName}
          helperText={errors.clientName?.message}
          fullWidth
        />
        <TextField
          label="担当者"
          {...register('assignee')}
          error={!!errors.assignee}
          helperText={errors.assignee?.message}
          fullWidth
        />
        <Stack direction="row" spacing={2}>
          <TextField label="ステータス" select {...register('status')} sx={{ minWidth: 160 }}>
            {CASE_STATUSES.map((s) => (
              <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
            ))}
          </TextField>
          <TextField label="優先度" select {...register('priority')} sx={{ minWidth: 160 }}>
            {CASE_PRIORITIES.map((p) => (
              <MenuItem key={p} value={p}>
                {p}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="期日"
            type="date"
            {...register('dueDate')}
            error={!!errors.dueDate}
            helperText={errors.dueDate?.message}
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </Stack>
        <TextField
          label="金額（円・任意）"
          inputMode="numeric"
          {...register('amount')}
          error={!!errors.amount}
          helperText={errors.amount?.message}
          fullWidth
        />
        <TextField label="備考" multiline rows={4} {...register('notes')} error={!!errors.notes} helperText={errors.notes?.message} fullWidth />
        <Stack direction="row" spacing={2}>
          <Button type="submit" variant="contained" disabled={submitting}>
            {initial ? '更新する' : '登録する'}
          </Button>
          <Button onClick={onCancel}>キャンセル</Button>
        </Stack>
      </Stack>
    </Box>
  )
}

// フォーム値（文字列の金額）→ API入力（number | null）への変換は呼び出し側の責務にする
export function toCaseInput(values: CaseFormValues) {
  return {
    title: values.title,
    clientName: values.clientName,
    assignee: values.assignee,
    status: values.status,
    priority: values.priority,
    dueDate: values.dueDate,
    amount: values.amount === '' ? null : Number(values.amount),
    notes: values.notes,
  }
}
