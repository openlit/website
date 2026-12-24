import { register } from 'lib/i18n/words'
import zh from './zh'
import vi from './vi'
import ko from './ko'
import ja from './ja'
import es from './es'
import ar from './ar'
import ur from './ur'

/** Every language's words, for server code. Never import this from a client component. */
register('zh', zh)
register('vi', vi)
register('ko', ko)
register('ja', ja)
register('es', es)
register('ar', ar)
register('ur', ur)
