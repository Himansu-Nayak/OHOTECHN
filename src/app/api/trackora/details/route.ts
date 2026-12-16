import { NextRequest, NextResponse } from 'next/server';
import { trackoraConfig } from '@/config/trackora';
import { siteConfig } from '@/config/site';

const BACKEND_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8080';

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const cookieToken = request.cookies.get('oho_token')?.value;
  const bearerToken =
    authHeader && authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : cookieToken || '';

  if (!bearerToken) {
    return NextResponse.json(
      {
        success: false,
        message: 'Authentication required to access TRACKORA technical and commercial details.',
      },
      { status: 401 }
    );
  }

  let verifiedRole = 'ROLE_CUSTOMER';
  let userEmail = '';

  // Validate session token against Spring Boot backend when reachable
  try {
    const meRes = await fetch(`${BACKEND_BASE}/api/auth/me`, {
      headers: { Authorization: `Bearer ${bearerToken}` },
      cache: 'no-store',
    });

    if (meRes.status === 401 || meRes.status === 403) {
      return NextResponse.json(
        { success: false, message: 'Invalid or expired session token.' },
        { status: 401 }
      );
    }

    if (!meRes.ok) {
      return NextResponse.json(
        { success: false, message: 'Unable to verify session token.' },
        { status: 401 }
      );
    }

    const meJson = await meRes.json();
    const userData = meJson?.data || meJson;
    if (userData?.role) verifiedRole = String(userData.role);
    if (userData?.email) userEmail = String(userData.email);
  } catch {
    return NextResponse.json(
      { success: false, message: 'Authentication service unavailable. Cannot verify TRACKORA access.' },
      { status: 503 }
    );
  }

  const isAdmin =
    verifiedRole === 'ROLE_ADMIN' ||
    verifiedRole === 'ADMIN' ||
    verifiedRole === 'ROLE_DEVELOPER' ||
    verifiedRole === 'DEVELOPER';

  return NextResponse.json({
    success: true,
    accessTier: isAdmin ? 'AUTHORIZED_TENANT_ADMINISTRATOR' : 'AUTHENTICATED_ACCOUNT',
    viewerEmail: userEmail || undefined,
    data: {
      product: {
        id: trackoraConfig.id,
        name: trackoraConfig.name,
        tagline: trackoraConfig.tagline,
        owner: `${siteConfig.name} (${siteConfig.legalName})`,
        commercialStatus: trackoraConfig.commercialStatus,
        defaultPackageCapacity: trackoraConfig.defaultPackageCapacity,
        defaultPackageName: trackoraConfig.defaultPackageName,
      },
      capabilitiesMatrix: trackoraConfig.capabilitiesMatrix,
      supportedPlatforms: trackoraConfig.supportedPlatforms,
      deploymentModels: trackoraConfig.deploymentModels,
      faqs: trackoraConfig.faqs,
      retentionDefaults: {
        activityMetadataDays: 'Configurable (Default: 90 days)',
        authorizedSnapshotsDays: 'Configurable (Default: 30 days)',
        securityAuditLogsDays: 'Configurable (Default: 365 days)',
        deletionWorkflow: 'Role-authorized purge & DPDP offboarding deletion request',
      },
      support: {
        email: siteConfig.contact.email,
        phone: siteConfig.contact.phone,
        hours: siteConfig.contact.hours,
      },
    },
  });
}
