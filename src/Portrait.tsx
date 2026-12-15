import { useId } from 'react'

// Keep the original 1220px WebP untouched. Clip its background in the layout,
// using separate viewports for the header avatar and the main portrait.
export function Portrait({ src, small = false }: { src: string; small?: boolean }) {
  const id = useId()
  return (
    <svg
      className={small ? 'avatar' : 'portrait'}
      viewBox={small ? '327 40 566 566' : '150 52 920 920'}
      role={small ? undefined : 'img'}
      aria-hidden={small || undefined}
      aria-label={small ? undefined : 'Mohamed Ibrahim ElSekely'}
    >
      <defs>
        <clipPath id={id} clipPathUnits="userSpaceOnUse">
          <path
            d="M222 1080 L218 1020 Q218 995 229 964 L231 913 Q238 887 248 859 L264 784
            Q266 731 272 700 L279 653 Q280 625 300 595 Q313 555 340 545
            Q369 536 416 525 L491 495 L508 488 Q513 479 518 472 L523 468
            C525 450 522 441 513 428 C501 411 493 395 490 372
            C481 372 474 364 480 347 C477 329 469 314 471 290
            Q472 272 487 285 C486 268 484 248 480 232
            C480 224 475 216 479 204 C480 193 483 189 492 183
            C494 176 493 169 495 161 Q497 150 503 145
            C508 142 514 139 517 134 Q520 129 525 128
            Q530 122 538 120 C541 111 551 109 563 109
            C571 108 576 96 592 99 Q599 92 609 96
            Q615 94 623 97 C632 93 638 97 644 97
            C655 98 658 107 670 112 Q692 118 700 127
            C714 125 724 140 726 153 Q730 164 723 180
            C734 178 740 192 741 207 C744 227 736 238 735 259
            Q733 277 731 291 C741 282 749 285 747 300
            C747 318 736 335 733 351 C737 364 734 375 719 375
            Q712 402 703 416 L701 430 L708 434 L743 482
            Q808 512 850 527 L924 554 Q942 559 954 570 Q975 574 984 612 Q991 638 1003 686
            L1016 738 Q1024 758 1016 790 Q1011 840 1033 900 L1055 998 L1060 1075 Z"
          />
        </clipPath>
      </defs>
      <image href={src} width="1220" height="1220" clipPath={'url(#' + id + ')'} />
    </svg>
  )
}
