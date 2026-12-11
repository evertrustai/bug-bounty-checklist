import { webPart1 } from './web-part1'
import { webPart2 } from './web-part2'
import { webPart3 } from './web-part3'
import { webPart4 } from './web-part4'
import { apiPart1 } from './api-part1'
import { apiPart2 } from './api-part2'
import { apiPart3 } from './api-part3'
import { apiPart4 } from './api-part4'
import { apiPart5 } from './api-part5'
import { apiPart6 } from './api-part6'
import { androidPart1 } from './android-part1'
import { androidPart2 } from './android-part2'
import { androidPart3 } from './android-part3'
import { androidPart4 } from './android-part4'
import { androidPart5 } from './android-part5'
import { androidPart6 } from './android-part6'
import { iosPart1 } from './ios-part1'
import { iosPart2 } from './ios-part2'
import { iosPart3 } from './ios-part3'
import { iosPart4 } from './ios-part4'
import { iosPart5 } from './ios-part5'
import { iosPart6 } from './ios-part6'
import { web3Part1 } from './web3-part1'
import { web3Part2 } from './web3-part2'
import { web3Part3 } from './web3-part3'
import { web3Part4 } from './web3-part4'
import { web3Part5 } from './web3-part5'
import { web3Part6 } from './web3-part6'

export const platforms = [
  { id: 'web', name: 'Web', icon: '🌐', available: true },
  { id: 'api', name: 'API', icon: '⚡', available: true },
  { id: 'android', name: 'Android', icon: '🤖', available: true },
  { id: 'ios', name: 'iOS', icon: '🍎', available: true },
  { id: 'web3', name: 'Web3', icon: '⛓️', available: true },
]

export const checklistData = {
  web: [...webPart1, ...webPart2, ...webPart3, ...webPart4],
  api: [...apiPart1, ...apiPart2, ...apiPart3, ...apiPart4, ...apiPart5, ...apiPart6],
  android: [...androidPart1, ...androidPart2, ...androidPart3, ...androidPart4, ...androidPart5, ...androidPart6],
  ios: [...iosPart1, ...iosPart2, ...iosPart3, ...iosPart4, ...iosPart5, ...iosPart6],
  web3: [...web3Part1, ...web3Part2, ...web3Part3, ...web3Part4, ...web3Part5, ...web3Part6],
}
