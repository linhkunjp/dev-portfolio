import vi_VN from './vi.json'
import en_US from './us.json'
import ja_JP from './jp.json'
import zh_CN from './cn.json'
import ko_KR from './kr.json'

type Messages = Record<string, Record<string, string>>;

const messages: Messages = {
  vi_VN: vi_VN,
  en_US: en_US,
  ja_JP: ja_JP,
  zh_CN: zh_CN,
  ko_KR: ko_KR,
}

export default messages
